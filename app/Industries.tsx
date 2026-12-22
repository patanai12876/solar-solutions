"use client";

import { useState } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";

const industries = [
  {
    name: "Residential Solar", audience: "For homeowners", tag: "Residential",
    description: "Power your home with a solar system designed around your rooftop, daily usage and backup needs.",
    image: "https://images.unsplash.com/flagged/photo-1566838616838-c3a720672aad?auto=format&fit=crop&w=1600&q=85",
    action: "Discuss residential solar",
  },
  {
    name: "Commercial Solar", audience: "For business owners", tag: "Commercial",
    description: "Plan a solar installation around your business hours, available roof space and operating energy costs.",
    image: "https://images.unsplash.com/photo-1745321633881-d2d2218911bd?auto=format&fit=crop&w=1600&q=85",
    action: "Discuss commercial solar",
  },
  {
    name: "Agricultural Solar", audience: "For farms & growers", tag: "Agriculture",
    description: "Explore solar solutions for irrigation and farm operations, with system sizing tailored to your site and water needs.",
    image: "https://images.unsplash.com/photo-1670519808728-335b1eb2ef52?auto=format&fit=crop&w=1600&q=85",
    action: "Discuss agricultural solar",
  },
];

export default function Industries() {
  const [active, setActive] = useState(0);
  const industry = industries[active];

  return <section className="industries-section section-pad" id="solutions">
    <div className="container">
      <div className="industries-heading">
        <div className="section-kicker light-kicker">SOLAR SOLUTIONS</div>
        <h2>Industries we <span>serve.</span></h2>
      </div>
      <div className="industries-grid">
        <article className="industry-photo" aria-live="polite">
          <div className="industry-image" key={industry.image} style={{ backgroundImage: `url("${industry.image}")` }} />
          <div className="industry-shade" />
          <div className="industry-tag"><i /> 0{active + 1} <span>/</span> {industry.tag}</div>
          <div className="industry-detail">
            <h3>{industry.name}</h3>
            <p>{industry.description}</p>
            <a href="#contact" className="btn btn-orange">{industry.action} <ArrowRight size={19} /></a>
          </div>
        </article>
        <div className="industry-options" aria-label="Choose an industry">
          {industries.map((item, index) => <button type="button" key={item.tag}
            className={active === index ? "industry-option selected" : "industry-option"}
            aria-pressed={active === index} onClick={() => setActive(index)}>
            <span className="industry-number">0{index + 1}</span>
            <span className="industry-option-text"><strong>{item.name}</strong><small>{item.audience}</small></span>
            <span className="industry-chevron"><ChevronRight size={19} /></span>
          </button>)}
        </div>
      </div>
    </div>
  </section>;
}
