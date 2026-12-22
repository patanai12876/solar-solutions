"use client";

import { contactPhone } from "./contactDetails";

import { useState } from "react";
import SolarEstimator from "./SolarEstimator";
import Industries from "./Industries";
import ProjectShowcase from "./ProjectShowcase";
import CustomerReviews from "./CustomerReviews";
import SiteFooter from "./SiteFooter";
import BackToTop from "./BackToTop";
import { motion } from "framer-motion";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BatteryCharging,
  Check, ChevronDown, ChevronRight, CircleHelp, ClipboardCheck, Factory,
  House, Leaf, Menu, MessageCircle, Phone, ShieldCheck, Sun, X,
  Zap
} from "lucide-react";

const faqs = [
  ["How do I know what solar system size I need?", "Your ideal system depends on your electricity consumption, daytime usage, roof space, connection type and budget. Share a recent bill and our team can help assess a suitable configuration."],
  ["Do you provide a site survey before installation?", "A site assessment is an important step before a final proposal. It helps verify roof conditions, shading, electrical requirements and practical installation details."],
  ["Can I add batteries to my solar system?", "Yes, a compatible hybrid system can include battery storage. The right capacity depends on which appliances you want to back up and for how long."],
  ["How can I request a quotation?", "Use the form on this page or contact the team on WhatsApp. Share your city and approximate monthly bill so the initial discussion is more useful."],
];

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [leadSent, setLeadSent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [form, setForm] = useState({ name: "", phone: "", city: "", bill: "" });

  const whatsapp = `https://wa.me/${contactPhone.international}?text=` + encodeURIComponent("Assalam o Alaikum! I would like to request a solar quotation.");

  function submitLead(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const message = `Solar enquiry from website%0AName: ${encodeURIComponent(form.name)}%0APhone: ${encodeURIComponent(form.phone)}%0ACity: ${encodeURIComponent(form.city)}%0AMonthly bill: ${encodeURIComponent(form.bill || "Not provided")}`;
    window.open(`https://wa.me/${contactPhone.international}?text=${message}`, "_blank", "noopener,noreferrer");
    setLeadSent(true);
  }

  return (
    <main>
      <div className="topbar">
        <div className="container topbar-inner">
          <span><Sun size={14} /> Powering a brighter, more energy-independent Pakistan</span>
          <div><a href={`tel:+${contactPhone.international}`}><Phone size={13} /> {contactPhone.display}</a><span className="top-divider" /> <span>Mon – Sat: 9:00 AM – 6:00 PM</span></div>
        </div>
      </div>

      <header className="header">
        <div className="container nav-wrap">
          <a href="#" className="brand" aria-label="Solar home">
            <span className="brand-mark"><Sun size={22} strokeWidth={2.4} /></span>
            <span>SOLAR<span className="brand-sub">ENERGY SOLUTIONS</span></span>
          </a>
          <nav className={mobileOpen ? "nav-links open" : "nav-links"}>
            <a href="#" onClick={() => setMobileOpen(false)}>Home</a>
            <a href="#about" onClick={() => setMobileOpen(false)}>About</a>
            <a href="#solutions" onClick={() => setMobileOpen(false)}>Services</a>
            <a href="#projects" onClick={() => setMobileOpen(false)}>Projects</a>
            <a href="#contact" onClick={() => setMobileOpen(false)}>Contact</a>
            <a className="mobile-cta" href="#contact" onClick={() => setMobileOpen(false)}>Get a free quote <ArrowUpRight size={16} /></a>
          </nav>
          <a className="nav-cta" href="#contact">Get a free quote <ArrowUpRight size={16} /></a>
          <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-overlay" />
        <div className="container hero-content">
          <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>
            <div className="eyebrow light"><span /> SMARTER ENERGY STARTS HERE</div>
            <h1>Why Pay More<br />When the Sun<br /><em>Can Power You?</em></h1>
            <p className="hero-copy">Take control of rising electricity costs with thoughtfully designed solar solutions for your home and business.</p>
            <div className="hero-actions">
              <a href="#solutions" className="btn btn-orange hero-btn">Explore services <ArrowDownRight size={17} /></a>
              <a href="#calculator" className="btn hero-btn hero-estimator-btn">Solar savings estimator <Zap size={17} /></a>
            </div>
            <div className="hero-proof">
              <div className="hero-proof-icon"><ShieldCheck size={23} /></div>
              <div><strong>Energy solutions built around you</strong><small>From first assessment to ongoing support</small></div>
            </div>
          </motion.div>
        </div>
        <div className="hero-side-note"><span>LAHORE</span><i /> DESIGNED FOR PAKISTAN</div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ChevronDown size={15} /></a>
      </section>

      <section className="assurance-section" id="about">
        <div className="container assurance-inner">
          <div className="assurance-kicker"><i /> ABOUT US <i /></div>
          <h2>Solar solutions built<br /><span>around your needs.</span></h2>
          <p className="assurance-copy">Solar helps homes, businesses and farms across Pakistan plan for a more reliable energy future. From the first site assessment to system design, installation and aftercare, our team focuses on clear advice and a system suited to your property.</p>
          <a href="#contact" className="assurance-cta">Get a free solar assessment <ArrowRight size={20} /></a>
          <small className="assurance-caption">Personalized advice · No obligation</small>
          <div className="assurance-badges">
            <div><House size={19} /> Residential</div>
            <div><Factory size={19} /> Commercial</div>
            <div><ShieldCheck size={19} /> Quality-focused installation</div>
            <div><Zap size={19} /> Solar &amp; backup</div>
          </div>
          <div className="assurance-rule" />
        </div>
      </section>

      <Industries />

      <SolarEstimator />

      <ProjectShowcase />

      <CustomerReviews />

      <section className="faq-section section-pad" id="faq">
        <div className="container faq-grid">
          <div className="faq-intro">
            <div className="section-kicker">FREQUENTLY ASKED QUESTIONS</div>
            <h2>Before you<br /><span>make the switch.</span></h2>
            <p>Have another question? Our team can help you understand your options.</p>
            <a href="#contact" className="btn btn-orange">Ask us directly <ArrowUpRight size={17} /></a>
          </div>
          <div className="faq-list">{faqs.map(([q,a],i) => <div className={`faq-item ${openFaq === i ? "active" : ""}`} key={q}>
            <button aria-expanded={openFaq === i} aria-controls={`faq-answer-${i}`} onClick={() => setOpenFaq(openFaq === i ? null : i)}>
              <span className="faq-number">0{i + 1}</span><span className="faq-question">{q}</span><span className="faq-icon"><ChevronDown size={19} /></span>
            </button>
            <div id={`faq-answer-${i}`} hidden={openFaq !== i}><p>{a}</p></div>
          </div>)}</div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="container contact-grid">
          <div className="contact-copy"><div className="section-kicker light-kicker">YOUR NEXT STEP STARTS HERE</div><h2>Let's find the<br /><em>right solar fit.</em></h2><p>Tell us a little about your property and energy needs. We'll get in touch to discuss the next steps.</p><div className="contact-detail"><MessageCircle size={19} /><span><small>CHAT WITH OUR TEAM</small><b>WhatsApp us for a quick conversation</b></span></div><div className="contact-detail"><Phone size={19} /><span><small>CALL OUR TEAM</small><b>{contactPhone.display}</b></span></div></div>
          <form className="contact-form" onSubmit={submitLead}>
            <div className="form-heading"><span>FREE CONSULTATION</span><h3>Request your solar quote</h3><p>Share your details and we'll take it from here.</p></div>
            {leadSent ? <div className="success-state"><div><Check size={27} /></div><h3>Your enquiry is ready.</h3><p>WhatsApp should open with your details. Send the message to complete your enquiry.</p><button type="button" className="btn btn-dark" onClick={() => setLeadSent(false)}>Submit another enquiry</button></div> : <>
              <label>YOUR NAME<input required value={form.name} onChange={e => setForm({...form, name:e.target.value})} placeholder="Enter your full name" /></label>
              <label>PHONE NUMBER<input required type="tel" value={form.phone} onChange={e => setForm({...form, phone:e.target.value})} placeholder="+92 3XX XXXXXXX" /></label>
              <div className="form-row"><label>CITY<input required value={form.city} onChange={e => setForm({...form, city:e.target.value})} placeholder="e.g. Lahore" /></label><label>MONTHLY BILL<select value={form.bill} onChange={e => setForm({...form, bill:e.target.value})}><option value="">Select range</option><option>Under Rs. 15,000</option><option>Rs. 15,000 – 30,000</option><option>Rs. 30,000 – 60,000</option><option>Rs. 60,000 – 100,000</option><option>Above Rs. 100,000</option></select></label></div>
              <button className="btn btn-orange full-btn" type="submit">Request my consultation <ArrowUpRight size={17} /></button><small className="form-privacy">By submitting, you agree to be contacted about your solar enquiry.</small>
            </>}
          </form>
        </div>
      </section>

      <SiteFooter whatsapp={whatsapp} />
      <BackToTop />
      <a href={whatsapp} target="_blank" rel="noreferrer" className="floating-wa" aria-label="Chat on WhatsApp"><MessageCircle size={23} /></a>
    </main>
  );
}
