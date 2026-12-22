"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, BatteryCharging, MapPin, PanelsTopLeft, Zap } from "lucide-react";

const projects = [
  {
    title: "Sukheki Poultry Control Shed",
    location: "Sukheki",
    description: "Solar installed a 148 kW system at a poultry control shed in Sukheki to support the facility’s energy needs and more efficient operations.",
    system: "148 kW solar",
    panels: "",
    battery: "",
    billReduction: "Less than 70%",
    photos: ["/projects/solar-installation-01-1.png", "/projects/solar-installation-01-2.png"],
  },
  {
    title: "Johar Town Hybrid Solar",
    location: "Johar Town, Lahore",
    description: "An 8 kW hybrid solar system in Johar Town, with 20 Canadian 595 W panels and a Dyness battery for backup.",
    system: "8 kW hybrid",
    panels: "20 × Canadian 595 W",
    battery: "Dyness 5 kW battery",
    billReduction: "",
    photos: ["/projects/solar-installation-02-1.png", "/projects/solar-installation-02-2.png"],
  },
];

function ProjectCard({ project }: { project: typeof projects[number] }) {
  const [photo, setPhoto] = useState(0);
  const count = project.photos.length;
  return <article className="work-card">
    <div className="work-photo">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={project.photos[photo]} alt={`${project.title}, view ${photo + 1}`} />
      {project.location && <span className="work-location"><MapPin size={15} /> {project.location}</span>}
      {count > 1 && <>
        <button className="work-arrow previous" aria-label="Previous project photo" onClick={() => setPhoto((photo + count - 1) % count)}><ArrowLeft size={18} /></button>
        <button className="work-arrow next" aria-label="Next project photo" onClick={() => setPhoto((photo + 1) % count)}><ArrowRight size={18} /></button>
      </>}
      <span className="work-count" aria-live="polite">{photo + 1} / {count}</span>
    </div>
    <div className="work-card-body">
      <div className="work-card-kicker">SOLAR PROJECT</div>
      <h3>{project.title}</h3>
      <p className="work-description">{project.description}</p>
      <div className="work-bill"><span><Zap size={18} /> Bill reduction</span><strong>{project.billReduction || "To be confirmed"}</strong></div>
      <div className="work-specs">
        <div><Zap size={18} /><span><small>System</small><b>{project.system || "To be confirmed"}</b></span></div>
        {project.panels && <div><PanelsTopLeft size={18} /><span><small>Solar panels</small><b>{project.panels}</b></span></div>}
        {project.battery && <div><BatteryCharging size={18} /><span><small>Battery</small><b>{project.battery}</b></span></div>}
      </div>
      <button type="button" className="case-study-button" disabled>Case study <ArrowUpRight size={17} /><small>Coming soon</small></button>
    </div>
  </article>;
}

export default function ProjectShowcase() {
  return <section className="projects section-pad real-projects" id="projects">
    <div className="container">
      <div className="section-head">
        <div><div className="section-kicker">OUR PROJECTS</div><h2>Our work<span>.</span></h2></div>
      </div>
      <div className="work-list">
        {projects.map(project => <ProjectCard key={project.photos[0]} project={project} />)}
      </div>
      <div className="work-cta"><a href="#contact" className="btn btn-orange">Discuss your project <ArrowUpRight size={19} /></a></div>
    </div>
  </section>;
}
