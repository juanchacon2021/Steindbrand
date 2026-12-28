"use client";
import { useState } from "react";

// Categorías: cambia "soon" por false cuando el producto exista
const items = [
  { cat: "Bags", name: "Tactical Cooler Backpack", img: "/bag-tan.webp", soon: false },
  { cat: "Camping", name: "Camp essentials", img: "", soon: true },
  { cat: "Trail", name: "Trail accessories", img: "", soon: true },
];
const cats = ["All", "Bags", "Camping", "Trail"];
const trips: Record<string, string[]> = {
  Camping: ["Cold food for the first night", "Water bottles in the side pockets", "Headlamp and spare batteries", "First aid kit"],
  Picnic: ["Drinks and ice packs", "Sandwiches in sealed containers", "Small blanket", "Bag for your trash"],
  Fishing: ["Snacks and cold drinks", "Sunscreen and hat", "Small towel", "Pliers in a front pocket"],
  Cycling: ["Two water bottles", "Energy snacks", "Light rain jacket", "Repair kit"],
};
const faqs = [
  ["Where can I buy it?", "On Amazon. The buy button will appear on this page as soon as the listing is live."],
  ["Who handles payment and shipping?", "You buy on Amazon, so checkout, delivery and returns go through your Amazon order."],
  ["Is the backpack waterproof?", "The fabric is water-repellent, so it handles splashes. Do not submerge it."],
  ["Which colors are there?", "Tan, black, camo and gray."],
];

export function Categories() {
  const [cat, setCat] = useState("All");
  return (<section id="categories" className="cats">
    <h2>Find your gear</h2>
    <div className="chips" role="group" aria-label="Filter by category">
      {cats.map(c => <button key={c} aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>)}
    </div>
    <div className="cards">{items.filter(i => cat === "All" || i.cat === cat).map(i =>
      <article key={cat + i.name}>
        <img className={i.img ? "" : "ghost"} src={i.img || "/logo.png"} alt="" />
        <h3>{i.name}</h3>
        {i.soon ? <p>Coming soon</p> : <a href="#gear">See details</a>}
      </article>)}</div>
  </section>);
}

export function PackGuide() {
  const [trip, setTrip] = useState("Camping");
  return (<section className="guide mesh">
    <div><h2>Pack for the trip</h2><p>Pick your plan and get a starting checklist.</p>
      <div className="chips" role="group" aria-label="Choose a trip">
        {Object.keys(trips).map(t => <button key={t} aria-pressed={t === trip} onClick={() => setTrip(t)}>{t}</button>)}
      </div></div>
    <ul key={trip} aria-live="polite">{trips[trip].map((x, n) => <li key={x} style={{ animationDelay: n * 90 + "ms" }}>{x}</li>)}</ul>
  </section>);
}

export function Faq() {
  return (<section className="faq"><h2>Good to know</h2>
    {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
  </section>);
}
