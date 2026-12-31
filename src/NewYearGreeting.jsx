import React, { useEffect, useState } from "react";
import "./new-year-greeting.css";
import { NEW_YEAR_WISH_START, NEW_YEAR_WISH_END, isNewYearGreetingActive } from "./newYearTiming.js";

// Never write the temporary greeting into prerendered HTML. The browser evaluates IST on load.
export function useNewYearGreeting() {
  const [active, setActive] = useState(() => typeof window !== 'undefined' && isNewYearGreetingActive());
  useEffect(() => {
    let timer;
    const refresh = () => {
      window.clearTimeout(timer);
      const now = Date.now();
      setActive(isNewYearGreetingActive(now));
      const boundary = now < NEW_YEAR_WISH_START ? NEW_YEAR_WISH_START : NEW_YEAR_WISH_END;
      if (now < NEW_YEAR_WISH_END) {
        timer = window.setTimeout(refresh, Math.min(boundary - now, 60000));
      }
    };
    refresh();
    document.addEventListener("visibilitychange", refresh);
    window.addEventListener("focus", refresh);
    window.addEventListener("pageshow", refresh);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", refresh);
      window.removeEventListener("focus", refresh);
      window.removeEventListener("pageshow", refresh);
    };
  }, []);
  return active;
}

// Deterministic, decorative CSS-only motion. There are no per-frame JS loops,
// external assets, audio, requests or animations outside this banner.
const bursts = [
  { x: 12, y: 29, color: "#ffd481", radius: 78, delay: -1.4 },
  { x: 88, y: 31, color: "#c5b4ff", radius: 82, delay: -2.3 },
  { x: 19, y: 80, color: "#8bcaff", radius: 53, delay: -3.2 },
  { x: 81, y: 80, color: "#f6c96b", radius: 64, delay: -0.6 },
  { x: 5, y: 62, color: "#fff0bd", radius: 38, delay: -2.8 },
  { x: 96, y: 68, color: "#8cbce8", radius: 35, delay: -1.9 },
].map((burst, i) => ({
  id: i,
  style: { left: burst.x + "%", top: burst.y + "%" },
  particles: Array.from({ length: 32 }, (_, j) => ({
    id: j,
    style: {
      "--adw-ny-color": burst.color,
      "--adw-ny-angle": (j * 360 / 32) + "deg",
      "--adw-ny-radius": (burst.radius * (0.55 + (j % 4) * 0.15)).toFixed(1) + "px",
      "--adw-ny-delay": (burst.delay + (j % 3) * 0.055).toFixed(2) + "s",
    },
  })),
}));
const confetti = Array.from({ length: 35 }, (_, i) => ({
  id: i,
  style: {
    "--adw-ny-x": ((i * 37.71) % 100).toFixed(2) + "%",
    "--adw-ny-width": (i % 3 === 0 ? 3 : 2) + "px",
    "--adw-ny-height": (3 + i % 5) + "px",
    "--adw-ny-color": ["#f8d486", "#c7b3ff", "#e7f0ff", "#9fceec"][i % 4],
    "--adw-ny-time": (5 + i % 6) + "s",
    "--adw-ny-delay": (-(i * 0.73) % 8).toFixed(2) + "s",
    "--adw-ny-drift": (i % 2 ? 25 : -25) + "px",
  },
}));
const stars = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  symbol: i % 3 === 0 ? "✦" : "·",
  style: {
    "--adw-ny-x": ((i * 33.7 + 8) % 100).toFixed(2) + "%",
    "--adw-ny-y": ((i * 27 + 5) % 95) + "%",
    "--adw-ny-size": (8 + i % 6) + "px",
    "--adw-ny-delay": (-i * 0.38).toFixed(2) + "s",
  },
}));

export default function NewYearGreeting() {
  const active = useNewYearGreeting();
  if (!active) return null;
  return (
    <section className="adw-new-year-wish" aria-labelledby="adw-new-year-wish-title">
      <div className="adw-ny-atmosphere" aria-hidden="true"/>
      <div className="adw-ny-fireworks" aria-hidden="true" data-testid="new-year-fireworks">
        {bursts.map(({ id, style, particles }) => (
          <span key={id} style={style} className="adw-ny-burst" data-testid="new-year-burst">
            {particles.map(p => <i key={p.id} style={p.style}/>)}
          </span>
        ))}
      </div>
      <div className="adw-ny-confetti" aria-hidden="true" data-testid="new-year-confetti">
        {confetti.map(({ id, style }) => <i key={id} className="adw-ny-flake" style={style}/>)}
        {stars.map(({ id, symbol, style }) => <span key={id} className="adw-ny-star" style={style}>{symbol}</span>)}
      </div>
      <div className="adw-ny-content">
        <p className="adw-ny-brand">ADWebTechSolutions</p>
        <h2 id="adw-new-year-wish-title">Happy New Year <span>2027!</span></h2>
        <p className="adw-ny-copy">May 2027 bring new opportunities, growing businesses and remarkable success.</p>
        <p className="adw-ny-signature">With warm wishes from Team ADWebTechSolutions</p>
      </div>
    </section>
  );
}
