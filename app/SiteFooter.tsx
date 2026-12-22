import { contactPhone } from "./contactDetails";
import { ArrowUpRight, Facebook, Instagram, Linkedin, MessageCircle, Sun, Youtube } from "lucide-react";

const socialLinks = [
  { name: "Facebook", icon: Facebook },
  { name: "Instagram", icon: Instagram },
  { name: "LinkedIn", icon: Linkedin },
  { name: "YouTube", icon: Youtube },
];

export default function SiteFooter({ whatsapp }: { whatsapp: string }) {
  return <footer className="site-footer">
    <div className="container">
      <div className="footer-layout">
        <div className="footer-identity">
          <a href="#" className="brand footer-brand-logo" aria-label="Solar home">
            <span className="brand-mark"><Sun size={23} /></span>
            <span>SOLAR<span className="brand-sub">ENERGY SOLUTIONS</span></span>
          </a>
          <p>Solar solutions for homes, businesses and farms across Pakistan.</p>
          <div className="footer-socials" aria-label="Social media">
            {socialLinks.map(({ name, icon: Icon }) => <span key={name} role="img" aria-label={`${name} profile coming soon`} title={`${name} profile coming soon`}><Icon size={19} /></span>)}
          </div>
        </div>
        <div className="footer-links"><h3>Explore</h3><a href="#solutions">Services</a><a href="#solutions">Industries</a><a href="#projects">Our work</a><a href="#reviews">Customer reviews</a><a href="#faq">FAQs</a></div>
        <div className="footer-links"><h3>Get in touch</h3><a href={`tel:+${contactPhone.international}`}>{contactPhone.display}</a><a href="mailto:hello@solar.example">hello@solar.example</a><span>Lahore, Pakistan</span><a className="footer-chat" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={17} /> WhatsApp <ArrowUpRight size={15} /></a></div>
        <div className="footer-invite"><span>READY TO GO SOLAR?</span><h3>Let’s plan your system.</h3><a href="#contact" className="btn btn-orange">Get a free quote <ArrowUpRight size={17} /></a></div>
      </div>
      <div className="footer-legal"><span>© 2026 Solar. All rights reserved.</span><a href="#">Back to top <ArrowUpRight size={14} /></a></div>
    </div>
  </footer>;
}
