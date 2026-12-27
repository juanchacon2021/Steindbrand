"use client";
import { useEffect, useRef, useState } from "react";
import { track } from "@vercel/analytics";
import { products } from "../lib/products";

const bento = [
  ["wide", "Soft cooler inside", "A thermal compartment with a leak-resistant design, opened from the top zipper."],
  ["", "Water-repellent fabric", "Made to shrug off splashes on the trail."],
  ["", "Room to pack", "Large main body plus two front pockets."],
  ["", "Mesh side pockets", "Bottles stay within reach."],
  ["", "Webbing and slots", "Clip extra gear to the front."],
  ["wide", "Where it goes", "Camping, picnics, fishing days and bike rides."],
];

export default function Home() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const p = products[i];
  const [[color, prev], setColors] = useState(["tan", "tan"]);
  const paint = (c: string) => { if (c !== color) setColors([c, color]); };
  const bag = products[0];
  // Dos capas: el color nuevo se revela sobre el anterior
  const Bag = () => (<div className="bagstack">
    <img src={`/bag-${prev}.webp`} alt="" />
    <img key={color} className={color === prev ? "" : "reveal"} src={`/bag-${color}.webp`} alt={`${bag.name} in ${color}`} />
  </div>);
  const swatches = (cls: string) => (<ul className={cls} aria-label="Choose a color">{bag.colors.map(c =>
    <li key={c}><button aria-pressed={c === color} onClick={() => paint(c)}><img src={`/c-${c}.png`} alt="" /><span>{c}</span></button></li>)}</ul>);
  const go = (d: number) => setI((i + d + products.length) % products.length);

  useEffect(() => {
    const onScroll = () => document.documentElement.style.setProperty("--y", String(Math.min(scrollY, 900)));
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  // Partículas: brasas que suben ("Brand" = fuego)
  useEffect(() => {
    const c = canvas.current!, x = c.getContext("2d")!;
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const size = () => { c.width = c.offsetWidth; c.height = c.offsetHeight; };
    size(); addEventListener("resize", size);
    const dots = Array.from({ length: 70 }, () => [Math.random(), Math.random(), Math.random() * 2.5 + .5]);
    let id = 0;
    const draw = () => {
      x.clearRect(0, 0, c.width, c.height);
      dots.forEach(d => {
        d[1] -= d[2] * .0006; if (d[1] < 0) d[1] = 1;
        x.fillStyle = `rgba(255,150,60,${d[1] * .8})`;
        x.beginPath(); x.arc(d[0] * c.width + Math.sin(d[1] * 20) * 8, d[1] * c.height, d[2], 0, 7); x.fill();
      });
      id = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(id); removeEventListener("resize", size); };
  }, [paused]);

  return (<div className={paused ? "paused" : ""}>
    <header>
      <a href="#top" className="logo"><img src="/logo.png" alt="Steinbrand home" /></a>
      <nav aria-label="Main"><a href="#gear">Gear</a><a href="#story">Our story</a><a href="#contact">Contact</a></nav>
    </header>
    <main id="top">
      <section className="stage mesh">
        <div className="layer far" /><div className="layer mid" /><div className="layer near" />
        <canvas ref={canvas} aria-hidden="true" />
        <button className="arrow prev" aria-label="Previous product" onClick={() => go(-1)}>‹</button>
        <button className="arrow next" aria-label="Next product" onClick={() => go(1)}>›</button>
        <div className="giant" key={"w" + i} aria-hidden="true">
          {[...p.word].map((l, n) => <span key={n} style={{ animationDelay: n * 60 + "ms" }}>{l === " " ? "\u00a0" : l}</span>)}
        </div>
        <div className="info" key={"t" + i} aria-live="polite">
          <h1>{p.name}</h1><p>{p.text}</p>
          {p.amazonUrl ? <a className="btn" href={p.amazonUrl} onClick={() => track("amazon_click", { product: p.name, color })} target="_blank" rel="noopener noreferrer">Buy on Amazon</a>
            : <p className="soon">Coming soon to Amazon</p>}
        </div>
        <div className="product" key={"p" + i}>
          {p.image ? Bag() : <img className="ghost" src="/logo.png" alt="" />}
        </div>
        {p.colors.length > 0 && swatches("colors")}
        <button className="pause" onClick={() => setPaused(!paused)}>{paused ? "Play motion" : "Pause motion"}</button>
      </section>

      <div className="marquee" aria-hidden="true"><div>{"Stone tough · Fire driven · ".repeat(8)}</div></div>

      <section id="gear" className="detail">
        <div className="shot mesh">{Bag()}</div>
        <div>
          <h2>{bag.name}</h2>
          <p>{bag.text}</p>
          <h3>Color: <span className="cap">{color}</span></h3>
          {swatches("colors row")}
          <dl>{bag.specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
          {bag.amazonUrl ? <a className="btn" href={bag.amazonUrl} onClick={() => track("amazon_click", { product: bag.name, color })} target="_blank" rel="noopener noreferrer">Buy on Amazon</a> : <p className="soon">Coming soon to Amazon</p>}
        </div>
      </section>

      <section className="pillars">{[["Extreme durability", "Rugged gear, designed to withstand any terrain and challenge."], ["Absolute comfort", "The comforts of home stay intact on every expedition."], ["Guaranteed quality", "Only highly reliable products, so explorers always have the best support."]].map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}</section>

      <section className="mesh dark">
        <h2>Inside the backpack</h2>
        <div className="bento">{bento.map(([s, t, d]) => <article key={t} className={s}><h3>{t}</h3><p>{d}</p></article>)}</div>
      </section>

      <section id="story" className="story">
        <img src="/logo.png" alt="Steinbrand, Quality Outdoor Gear" />
        <div><h2>Stein and Brand</h2><p>Stein means stone. Brand means fire. The name joins the resilience of the mountains with a passion for adventure.</p></div>
      </section>
      <section id="contact" className="contact">
        <h2>Contact</h2><p>Our contact details are coming soon.</p>
      </section>
    </main>
    <footer><span>© 2026 Steinbrand</span>
      <a href="https://wa.me/584120754296" target="_blank" rel="noopener noreferrer">Developed by Juan Chacón</a></footer>
  </div>);
}
