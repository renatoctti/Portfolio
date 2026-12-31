"use client";
import { useEffect, useRef, useState } from "react";

type Point = [y: number, x: number];

interface Line {
  width: number;
  height: number;
  points: Point[]; // the track goes through these, always downwards
  horizon: number; // y where the track appears, far away
  near: number; // y where it reaches full size
  dark: number; // y where the dark last section starts
}

const clamp = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);

// An S-bend that goes `w` sideways in `h` down: arc, straight, arc. The fixed
// radius keeps the inner rail from kinking, which a plain easing curve does.
function bend(w: number, h: number, y: number) {
  const r = Math.min(64, h * 0.3);
  let lo = 0;
  let hi = Math.PI / 2;
  for (let i = 0; i < 24; i++) {
    const a = (lo + hi) / 2;
    const reach = 2 * r * (1 - Math.cos(a)) + (h - 2 * r * Math.sin(a)) * Math.tan(a);
    if (reach < Math.abs(w)) lo = a;
    else hi = a;
  }
  const arc = (d: number) => r - Math.sqrt(r * r - d * d);
  const end = r * Math.sin(lo);
  const x =
    y < end ? arc(y)
    : y > h - end ? Math.abs(w) - arc(h - y)
    : arc(end) + (y - end) * Math.tan(lo);
  return Math.sign(w) * x;
}

function xAt(points: Point[], y: number) {
  const i = points.findIndex(([py]) => py >= y);
  if (i === -1) return points[points.length - 1][1];
  if (i === 0) return points[0][1];
  const [y0, x0] = points[i - 1];
  const [y1, x1] = points[i];
  return x0 === x1 ? x0 : x0 + bend(x1 - x0, y1 - y0, y - y0);
}

const scaleAt = (l: Line, y: number) => mix(0.16, 1, clamp((y - l.horizon) / (l.near - l.horizon)));

function measure(main: HTMLElement): Line | null {
  const horizonEl = main.querySelector<HTMLElement>("[data-horizon]");
  const end = main.querySelector<HTMLElement>("[data-terminus]");
  const stops = [...main.querySelectorAll<HTMLElement>("[data-stop]")];
  if (!horizonEl || !end || !stops.length) return null;

  const box = main.getBoundingClientRect();
  const top = (el: Element) => el.getBoundingClientRect().top - box.top;
  const width = main.clientWidth;
  const wide = width >= 1024;
  const margin = Math.max(0, (width - 1240) / 2);
  const side = (i: number) => (!wide ? 32 : i % 2 ? width - margin - 64 : margin + 64);

  const horizon = top(horizonEl);
  const near = top(stops[0]);
  const hill = near - horizon;
  const points: Point[] = [
    [horizon, width * 0.7],
    [horizon + hill * 0.34, width * 0.62],
    [horizon + hill * 0.72, width * (wide ? 0.78 : 0.72)],
  ];
  const cross = wide ? 130 : 60;
  stops.forEach((stop, i) => {
    const y = top(stop);
    if (i > 0) points.push([y - cross, side(i - 1)]);
    points.push([y + (i ? cross : cross * 1.1), side(i)]);
  });
  points.push([top(end), side(stops.length - 1)]);

  return { width, height: main.offsetHeight, points, horizon, near, dark: top(stops[stops.length - 1]) };
}

// Two rails and the sleepers under them, as SVG path data.
function drawTrack(l: Line, gauge: number) {
  const rails = ["", ""];
  let sleepers = "";
  let gap = 0;
  const last = l.points[l.points.length - 1][0];
  let px = l.points[0][1];
  for (let y = l.horizon; y <= last; y += 2) {
    const x = xAt(l.points, y);
    const dx = xAt(l.points, y + 1) - xAt(l.points, y - 1);
    const len = Math.hypot(dx, 2);
    const nx = 2 / len;
    const ny = -dx / len;
    const s = scaleAt(l, y);
    const g = gauge * s;
    rails.forEach((_, i) => {
      const k = i ? g : -g;
      rails[i] += `${rails[i] ? "L" : "M"}${(x + nx * k).toFixed(1)} ${(y + ny * k).toFixed(1)}`;
    });
    gap += Math.hypot(x - px, 2);
    px = x;
    if (gap > gauge * 1.9 * s) {
      gap = 0;
      const k = g * 1.6;
      sleepers += `M${(x - nx * k).toFixed(1)} ${(y - ny * k).toFixed(1)}L${(x + nx * k).toFixed(1)} ${(y + ny * k).toFixed(1)}`;
    }
  }
  return { rails: rails.join(""), sleepers };
}

function Track({ line, id, light, dark }: { line: Line; id: string; light: string; dark: string }) {
  const { rails, sleepers } = drawTrack(line, line.width >= 1024 ? 13 : 8);
  const a = line.near / line.height;
  const b = line.dark / line.height;
  return (
    <svg width={line.width} height={line.height} className="absolute left-0 top-0 max-w-none" fill="none">
      {/* The first and last sections are dark, so the track changes color there. */}
      <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={line.height}>
        <stop offset={a} stopColor={dark} />
        <stop offset={a} stopColor={light} />
        <stop offset={b} stopColor={light} />
        <stop offset={b} stopColor={dark} />
      </linearGradient>
      <path d={sleepers} stroke={`url(#${id})`} strokeWidth="2" opacity="0.45" />
      <path d={rails} stroke={`url(#${id})`} strokeWidth="2.5" />
    </svg>
  );
}

export default function TramLine() {
  const root = useRef<HTMLDivElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const tram = useRef<HTMLDivElement>(null);
  const sign = useRef<SVGTextElement>(null);
  const [line, setLine] = useState<Line | null>(null);

  // The track is measured from the real layout, again whenever it changes size
  // (window, language, an opened project).
  useEffect(() => {
    const main = root.current?.parentElement;
    if (!main) return;
    const observer = new ResizeObserver(() => setLine(measure(main)));
    observer.observe(main);
    return () => observer.disconnect();
  }, []);

  const position = useRef<number | null>(null);
  useEffect(() => {
    const main = root.current?.parentElement;
    if (!line || !main) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const stops = [...main.querySelectorAll<HTMLElement>("[data-stop]")];
    const tops = stops.map((s) => s.offsetTop);
    const last = line.points[line.points.length - 1][0];
    let frame = 0;

    const target = () => {
      const vh = window.innerHeight;
      const max = line.height - vh;
      const scroll = clamp(window.scrollY, 0, max);
      // Low on the screen in the hero, near the middle after it, and at the
      // terminus exactly when the page ends.
      const free = Math.max(0.52, 0.86 - (scroll / vh) * 0.34);
      const arriving = ease(clamp(1 - (max - scroll) / vh));
      const y = scroll + vh * mix(free, (last - max) / vh, arriving);
      return clamp(y, line.horizon + (line.near - line.horizon) * 0.45, last);
    };

    const place = (y: number) => {
      if (!tram.current || !done.current || !sign.current) return;
      const x = xAt(line.points, y);
      const slope = xAt(line.points, y + 3) - xAt(line.points, y - 3);
      const lean = clamp(slope * 0.5, -9, 9);
      tram.current.style.transform = `translate(${x}px, ${y}px) scale(${scaleAt(line, y)}) rotate(${lean}deg)`;
      done.current.style.height = `${y}px`;
      let current = 0;
      tops.forEach((t, i) => {
        if (t <= y + 40) current = i;
      });
      const text = stops[current].dataset.stop ?? "";
      if (sign.current.textContent !== text) sign.current.textContent = text;
    };

    let before = 0;
    const tick = (now: number) => {
      const elapsed = before ? now - before : 16;
      before = now;
      const goal = target();
      const from = position.current ?? line.horizon;
      const next = calm || Math.abs(goal - from) < 0.4 ? goal : mix(from, goal, 1 - Math.exp(-elapsed / 140));
      position.current = next;
      place(next);
      frame = next === goal ? 0 : requestAnimationFrame(tick);
      if (!frame) before = 0;
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    wake();
    window.addEventListener("scroll", wake, { passive: true });
    return () => {
      window.removeEventListener("scroll", wake);
      cancelAnimationFrame(frame);
    };
  }, [line]);

  return (
    <div ref={root} aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
      {line && (
        <>
          <Track line={line} id="track-ahead" light="#a3b5aa" dark="#4d8069" />
          <div ref={done} className="absolute inset-x-0 top-0 h-0 overflow-hidden">
            <Track line={line} id="track-done" light="#0a5a40" dark="#f7b90f" />
          </div>
          <div ref={tram} className="absolute left-0 top-0 h-0 w-0 will-change-transform">
            <svg viewBox="0 0 96 124" className="absolute -left-[24px] -top-[50px] w-[48px] lg:-left-[46px] lg:-top-[96px] lg:w-[92px]">
              {/* pantograph and roof */}
              <path d="M34 12 48 2l14 10" fill="none" stroke="#10261d" strokeWidth="2.500" />
              <path d="M22 12h52l6 9H16z" fill="#10261d" />
              {/* body */}
              <path d="M16 20h64q8 0 8 9v74q0 9-9 9H17q-9 0-9-9V29q0-9 8-9z" fill="#f7b90f" stroke="#10261d" strokeWidth="2.500" />
              {/* destination sign: changes at each stop */}
              <rect x="13" y="25" width="70" height="15" rx="2" fill="#10261d" />
              <text ref={sign} x="48" y="36" textAnchor="middle" fill="#fff" fontSize="9.500" fontWeight="700" style={{ fontStretch: "75%", textTransform: "uppercase" }} />
              {/* windows */}
              <path d="M13 46h18v29H13zM35 46h26v29H35zM65 46h18v29H65z" fill="#cfe3da" stroke="#10261d" strokeWidth="2" />
              <path d="m38 72 12-23h7L45 72z" fill="#fff" opacity=".6" />
              {/* belt, line number, headlamp, bumper */}
              <path d="M9.200 81h77.600" stroke="#10261d" strokeWidth="2" />
              <text x="22" y="99" textAnchor="middle" fill="#10261d" fontSize="13" fontWeight="800">31</text>
              <circle cx="48" cy="94" r="8.500" fill="#fff" stroke="#10261d" strokeWidth="2.500" />
              <circle cx="75" cy="95" r="3.500" fill="#c33a22" />
              <path d="M14 112h68v6q0 3-3 3H17q-3 0-3-3z" fill="#10261d" />
            </svg>
          </div>
        </>
      )}
    </div>
  );
}
