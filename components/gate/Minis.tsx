"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useLocale } from "@/components/gate/LocaleProvider";
import styles from "./Minis.module.css";

export type MiniProp = "antenna" | "coffee" | "mail" | "note" | "headset" | "star" | "visor" | "shades";

/* Sprite sheets come from scripts/generate-agents.mjs: stand, step, step, wave. */
const sheets: Record<MiniProp, string> = {
  antenna: "phone",
  coffee: "coffee",
  mail: "mail",
  note: "note",
  headset: "headset",
  star: "check",
  visor: "visor",
  shades: "shades",
};

export function Mini({
  prop = "antenna",
  say,
  talking = false,
  running = false,
  delay = 0,
  className = "",
  style,
}: {
  prop?: MiniProp;
  say?: string;
  talking?: boolean;
  running?: boolean;
  delay?: number;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      className={`${styles.mini} ${talking ? styles.talking : ""} ${running ? styles.running : ""} ${className}`}
      style={{ ...style, "--delay": `${delay}s` } as CSSProperties}
      aria-hidden="true"
    >
      {say && <span className={styles.bubble}>{say}</span>}
      <span className={styles.figure} style={{ backgroundImage: `url(/gate-assets/agents/${sheets[prop]}.png)` }} />
    </span>
  );
}

/* x and y are percentages of the header; wide-only minis hide on phones. */
const crowd: Array<[number, number, number, MiniProp, boolean]> = [
  [51, 36, 80, "antenna", false],
  [59, 62, 116, "shades", false],
  [67, 34, 80, "coffee", false],
  [72, 66, 96, "mail", true],
  [80, 52, 136, "headset", true],
  [88, 66, 112, "visor", true],
  [93, 30, 80, "star", false],
  [44, 74, 80, "note", false],
];

const copy = {
  tr: {
    greet: ["Merhaba!", "Listeyi çıkardım.", "Kahve sizden.", "Taslak hazır."],
    welcome: "Hoş geldiniz!",
    waiting: "Sizi bekliyorduk.",
    ready: "Hazırım.",
    writing: "Not alıyorum…",
    sent: "Elinize sağlık!",
  },
  en: {
    greet: ["Hello!", "List is ready.", "Coffee's on you.", "Draft is done."],
    welcome: "Welcome!",
    waiting: "We were expecting you.",
    ready: "Ready when you are.",
    writing: "Taking notes…",
    sent: "Got it, thank you!",
  },
};

export function MiniCrowd() {
  const text = copy[useLocale()];
  return (
    <div className={styles.crowd}>
      {crowd.map(([x, y, size, prop, phone], index) => (
        <Mini
          key={index}
          prop={prop}
          delay={(index * 0.37) % 3}
          say={text.greet[index % text.greet.length]}
          className={`${phone ? styles.phone : styles.wide} ${x < 60 ? styles.near : ""}`}
          style={{ left: `${x}%`, top: `${y}%`, width: size }}
        />
      ))}
    </div>
  );
}

export function WaitingAtDoor() {
  const text = copy[useLocale()];
  return (
    <div className={styles.doorRow}>
      <Mini prop="coffee" say={text.waiting} style={{ width: 88 }} delay={0.4} />
      <Mini prop="headset" say={text.welcome} talking style={{ width: 116 }} />
      <Mini prop="visor" say={text.ready} style={{ width: 88 }} delay={0.9} />
    </div>
  );
}

/* Sits on the contact form and reacts to what the visitor is doing. */
export function FormBuddy() {
  const text = copy[useLocale()];
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"ready" | "writing" | "sent">("ready");

  useEffect(() => {
    const card = ref.current?.parentElement;
    if (!card) return;
    const writing = () => setState("writing");
    const rest = (event: FocusEvent) => {
      if (!card.contains(event.relatedTarget as Node | null)) setState("ready");
    };
    const sent = () => setState("sent");
    card.addEventListener("focusin", writing);
    card.addEventListener("focusout", rest);
    card.addEventListener("submit", sent, true);
    return () => {
      card.removeEventListener("focusin", writing);
      card.removeEventListener("focusout", rest);
      card.removeEventListener("submit", sent, true);
    };
  }, []);

  return (
    <div ref={ref} className={styles.buddy}>
      <Mini prop={state === "writing" ? "note" : "mail"} say={text[state]} talking style={{ width: 80 }} />
    </div>
  );
}
