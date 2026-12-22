"use client";

import { useState } from "react";
import { ArrowUpRight, Calculator } from "lucide-react";
import { contactPhone } from "./contactDetails";

const money = (value: number) => `Rs. ${Math.round(value).toLocaleString("en-PK")}`;
const ASSUMED_TARIFF = 50;

export default function SolarEstimator() {
  const [bill, setBill] = useState("30000");
  const [usage, setUsage] = useState("600");
  const [property, setProperty] = useState("Residential");
  const [quote, setQuote] = useState(false);
  const [lead, setLead] = useState({ name: "", phone: "", city: "Lahore" });

  function updateBill(value: string) {
    setBill(value);
    const nextBill = Number(value);
    setUsage(value === "" || !Number.isFinite(nextBill) ? "" : String(Math.max(0, Math.round(nextBill / ASSUMED_TARIFF))));
  }
  const amount = Math.max(0, Number(bill) || 0);
  const units = Math.max(0, Number(usage) || 0);
  const valid = amount > 0 && units > 0 && amount <= 100000000 && units <= 1000000;
  const size = valid ? Math.max(1, Math.ceil(units / 130 * 2) / 2) : 0;
  const panels = Math.ceil(size / 0.55);
  const cost = size * (property === "Commercial" ? 135000 : 150000);
  const savings = valid ? Math.min(amount, size * 130 * 0.75 * (amount / units)) : 0;
  const payback = savings ? cost / (savings * 12) : 0;

  function sendQuote(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const message = `Solar quote enquiry\nName: ${lead.name}\nPhone: ${lead.phone}\nCity: ${lead.city}\nMonthly bill: ${money(amount)}\nUsage: ${units} kWh\nProperty: ${property}\nEstimated system: ${size} kW`;
    window.open(`https://wa.me/${contactPhone.international}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  }

  return <section className="solar-calculator-section section-pad" id="calculator">
    <div className="container">
      <div className="solar-calculator-heading">
        <div className="section-kicker">SOLAR PLANNING TOOL</div>
        <h2>Estimate your <span>solar savings.</span></h2>
        <p>Explore an indicative system size and savings using your monthly electricity bill.</p>
      </div>
      <div className="solar-calculator-panel">
        <div className="solar-calculator-form">
          <div className="estimator-heading"><span className="estimator-symbol"><Calculator size={21} /></span><div><h3>Your electricity usage</h3></div></div>
          <div className="estimator-inputs">
            <label>Monthly bill (Rs.)<input type="number" min="1" max="100000000" value={bill} onChange={e => updateBill(e.target.value)} /></label>
            <label>Monthly usage (kWh)<input type="number" min="1" max="1000000" value={usage} onChange={e => setUsage(e.target.value)} /></label>
            <label className="property-field">Property type<select value={property} onChange={e => setProperty(e.target.value)}><option>Residential</option><option>Commercial</option></select></label>
          </div>
          <p className="estimator-assumptions">Bill changes estimate usage at Rs. {ASSUMED_TARIFF}/kWh. You can enter the actual kWh from your bill.</p>
        </div>
        <div className="solar-calculator-output">
          <h3>Your estimate</h3>
          <div className="estimator-results" aria-live="polite">
            <div><small>System size</small><strong>{valid ? `${size} kW` : "—"}</strong></div>
            <div><small>550 W panels</small><strong>{valid ? panels : "—"}</strong></div>
            <div><small>Installation cost</small><strong>{valid ? money(cost) : "—"}</strong></div>
            <div><small>Monthly savings</small><strong>{valid ? money(savings) : "—"}</strong></div>
            <div><small>Simple payback</small><strong>{valid ? `${payback.toFixed(1)} years` : "—"}</strong></div>
          </div>
          <button type="button" className="btn btn-orange" disabled={!valid} onClick={() => setQuote(!quote)}>{quote ? "Close quote form" : "Get My Free Solar Quote"} <ArrowUpRight size={17} /></button>
          {quote && <form className="estimator-quote" onSubmit={sendQuote}>
            <label>Full name<input required value={lead.name} onChange={e => setLead({ ...lead, name: e.target.value })} placeholder="Your name" /></label>
            <label>Phone number<input required type="tel" value={lead.phone} onChange={e => setLead({ ...lead, phone: e.target.value })} placeholder="03XX XXXXXXX" /></label>
            <label>City<input required value={lead.city} onChange={e => setLead({ ...lead, city: e.target.value })} /></label>
            <button className="btn btn-orange" type="submit" disabled={!valid}>Send via WhatsApp <ArrowUpRight size={17} /></button>
          </form>}
        </div>
      </div>
      <p className="estimator-assumptions calculator-note">Illustrative assumptions include 130 kWh per kW/month, 75% self-consumption, bill divided by usage as the effective tariff, and installation at Rs. {property === "Commercial" ? "135,000" : "150,000"}/kW. Export credits, financing and batteries are excluded. Actual savings depend on tariffs, usage, system design, installation costs and applicable regulations.</p>
    </div>
  </section>;
}
