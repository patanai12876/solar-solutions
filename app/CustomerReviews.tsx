"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";

const reviews = [
  { name: "Noor Mustafa", text: "I had a great experience with this solar company. Their team is highly professional and has proper knowledge about solar systems and electrical work. As an electrical student myself, I really enjoyed observing their workflow, planning, and …" },
  { name: "Ammas Sumair", text: "I recently had a solar system installed at my home, and the experience was flawless from start to finish. I am officially ‘Wapda free’ thanks to the high-quality setup provided by the team. …" },
  { name: "Arslan Farooqi", text: "Best solar company. I have asked them to install a 10kv system last year and they were very reasonable and professional. I have been tension free since" },
  { name: "Hassan Zeerak", text: "Since the installation, my electricity bills have almost dropped to zero, which has been a huge relief." },
  { name: "Khawar Khan", text: "The team was professional, completed the work on time, and explained everything clearly. The system is working perfectly so far. Highly recommended!" },
  { name: "Ali Jahanzaib", text: "Very professional team and offer very reasonable prices" },
  { name: "Ammar Ahmad Farid", text: "I got my solar system installed about a year ago, and everything has been working perfectly since …" },
  { name: "Ahsen Saleem", text: "Extremely professional dealing and work is more than satisfactory. Everything was transparent and the project was completed on time as committed. Post completion service is also great." },
];

export default function CustomerReviews() {
  const track = useRef<HTMLDivElement>(null);
  const [canPrevious, setCanPrevious] = useState(false);
  const [canNext, setCanNext] = useState(true);

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    function update() {
      if (!element) return;
      setCanPrevious(element.scrollLeft > 2);
      setCanNext(element.scrollLeft + element.clientWidth < element.scrollWidth - 2);
    }
    update();
    element.addEventListener("scroll", update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => { element.removeEventListener("scroll", update); observer.disconnect(); };
  }, []);

  function move(direction: number) {
    const element = track.current;
    const card = element?.firstElementChild as HTMLElement | null;
    if (!element || !card) return;
    const gap = parseFloat(getComputedStyle(element).columnGap) || 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: reduced ? "auto" : "smooth" });
  }

  return <section className="reviews-section section-pad" id="reviews">
    <div className="container">
      <div className="reviews-heading">
        <div className="assurance-kicker"><i /> CUSTOMER REVIEWS <i /></div>
        <h2>What our customers <span>say.</span></h2>
        <p>Read experiences shared by customers about their solar installations and service.</p>
      </div>
      <div className="reviews-track" ref={track} tabIndex={0} aria-label="Customer reviews">
        {reviews.map(review => <article className="review-card" key={review.name}>
          <div className="review-stars" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={18} fill="currentColor" />)}</div>
          <blockquote>{review.text}</blockquote>
          <div className="review-author"><span>{review.name.split(" ").map(part => part[0]).slice(0, 2).join("")}</span><div><strong>{review.name}</strong><small>Customer review</small></div></div>
        </article>)}
      </div>
      <div className="review-controls">
        <button aria-label="Previous reviews" disabled={!canPrevious} onClick={() => move(-1)}><ArrowLeft size={20} /></button>
        <button aria-label="Next reviews" disabled={!canNext} onClick={() => move(1)}><ArrowRight size={20} /></button>
      </div>
    </div>
  </section>;
}
