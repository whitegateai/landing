"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/components/gate/LocaleProvider";
import { Mini, type MiniProp } from "@/components/gate/Minis";
import styles from "./EasterEgg.module.css";

/* Type "merhaba" (or "hello") anywhere, or tap the footer wordmark five times. */
const passwords = ["merhaba", "hello"];
const squad: MiniProp[] = [
  "coffee", "visor", "mail", "headset", "star", "shades",
  "antenna", "mail", "headset", "note", "visor", "shades",
];
const copy = {
  tr: { line: "Bizi buldunuz! Siz mesaiden çıkın, gerisini biz hazırlarız.", close: "Kapat" },
  en: { line: "You found us! Head home, we'll get the rest ready.", close: "Close" },
};

/* Each mini picks a spot, runs there, catches its breath and picks another. */
function Runners() {
  const field = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const nodes = Array.from(field.current?.children ?? []) as HTMLElement[];
    if (!nodes.length) return;
    const phone = window.innerWidth < 768;
    const size = phone ? 52 : 80;
    const spot = () => ({
      x: Math.random() * (window.innerWidth - size),
      y: 70 + Math.random() * Math.max(0, window.innerHeight - size * 1.3 - 90),
    });
    const place = (node: HTMLElement, x: number, y: number, facing: number) => {
      node.style.width = `${size}px`;
      node.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      node.style.zIndex = String(Math.round(y));
      (node.firstElementChild as HTMLElement).style.transform = `rotate(${node.dataset.moving === "true" ? facing * 8 : 0}deg)`;
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      nodes.forEach((node, i) => place(node, ((i + 0.5) / nodes.length) * window.innerWidth - size / 2, window.innerHeight - size * 1.6, 1));
      return;
    }

    const runners = nodes.map((node, i) => ({
      node,
      x: i % 2 ? window.innerWidth + size : -size * 2,
      y: spot().y,
      to: spot(),
      speed: 260 + Math.random() * 260,
      rest: i * 0.09,
      facing: i % 2 ? -1 : 1,
    }));
    let last = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const step = Math.min(0.05, (now - last) / 1000);
      last = now;
      runners.forEach((r) => {
        if (r.rest > 0) {
          r.rest -= step;
          r.node.dataset.moving = "false";
        } else {
          const dx = r.to.x - r.x;
          const dy = r.to.y - r.y;
          const left = Math.hypot(dx, dy);
          if (left < 8) {
            r.to = spot();
            r.rest = Math.random() < 0.35 ? 0.25 + Math.random() * 0.6 : 0;
          } else {
            const move = Math.min(left, r.speed * step);
            r.x += (dx / left) * move;
            r.y += (dy / left) * move;
            if (Math.abs(dx) > 4) r.facing = dx > 0 ? 1 : -1;
          }
          r.node.dataset.moving = "true";
        }
        place(r.node, r.x, r.y, r.facing);
      });
      frame = requestAnimationFrame(tick);
    };
    runners.forEach((r) => place(r.node, r.x, r.y, r.facing));
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div ref={field}>
      {squad.map((prop, index) => (
        <div key={index} className={styles.runner}>
          <div>
            <Mini prop={prop} delay={index * 0.11} running />
          </div>
        </div>
      ))}
    </div>
  );
}

export function EasterEgg() {
  const text = copy[useLocale()];
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let typed = "";
    let taps = 0;
    let tapTimer = 0;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") return setOpen(false);
      const target = event.target as HTMLElement;
      if (target.closest("input, textarea, select, [contenteditable]")) return;
      if (event.key.length !== 1 || event.ctrlKey || event.metaKey || event.altKey) return;
      typed = (typed + event.key.toLowerCase()).slice(-12);
      if (passwords.some((word) => typed.endsWith(word))) {
        typed = "";
        setOpen(true);
      }
    };
    const onClick = (event: MouseEvent) => {
      if (!(event.target as Element).closest(".whitegate-footer-wordmark")) return;
      window.clearTimeout(tapTimer);
      tapTimer = window.setTimeout(() => (taps = 0), 1500);
      if (++taps >= 5) {
        taps = 0;
        setOpen(true);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
      window.clearTimeout(tapTimer);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => setOpen(false), 14000);
    return () => window.clearTimeout(timer);
  }, [open]);

  if (!open) return null;

  return (
    <div className={styles.stage} role="status">
      <Runners />
      <div className={styles.card}>
        <p>{text.line}</p>
        <button type="button" onClick={() => setOpen(false)}>{text.close}</button>
      </div>
    </div>
  );
}
