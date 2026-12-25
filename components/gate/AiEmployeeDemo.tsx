"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./AiEmployeeDemo.module.css";

export type DemoTask = {
  ask: string;
  steps: string[];
  result: string;
  detail: string;
  approve: string;
  approved: string;
};
export type DemoContent = {
  you: string;
  employee: string;
  outcome: string;
  hint: string;
  states: { idle: string; working: string; waiting: string; done: string };
  empty: string;
  note: string;
  tasks: DemoTask[];
};

type Phase = "idle" | "working" | "waiting" | "done";
const STEP_MS = 1100;

/** The sheet the agent shows in each phase; see scripts/generate-agents.mjs. */
const sheet: Record<Phase, string> = { idle: "hero", working: "note", waiting: "hero", done: "check" };

/** The WhiteGate agent: leans toward the pointer, hops while working, waves when it needs you. */
function Agent({ phase }: { phase: Phase }) {
  const ref = useRef<HTMLDivElement>(null);
  const [lean, setLean] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const look = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const box = ref.current?.getBoundingClientRect();
        if (!box || box.bottom < 0 || box.top > window.innerHeight) return;
        setLean(Math.round(Math.max(-1, Math.min(1, (event.clientX - (box.left + box.width / 2)) / 420)) * 6));
      });
    };
    window.addEventListener("pointermove", look, { passive: true });
    return () => { window.removeEventListener("pointermove", look); cancelAnimationFrame(frame); };
  }, []);

  return (
    <div ref={ref} className={styles.agent} style={{ transform: `rotate(${lean}deg)` }} aria-hidden="true">
      {Object.values({ idle: "hero", working: "note", done: "check" }).map((name) => (
        <span key={name} className={`${styles.sprite} ${styles[phase]}`} hidden={sheet[phase] !== name} style={{ backgroundImage: `url(/gate-assets/agents/${name}-lg.png)` }} />
      ))}
    </div>
  );
}

export function AiEmployeeDemo({ content }: { content: DemoContent }) {
  const root = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  const [active, setActive] = useState<number | null>(null);
  const [step, setStep] = useState(0);
  const [phase, setPhase] = useState<Phase>("idle");

  const give = useCallback((index: number) => {
    started.current = true;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setActive(index);
    setStep(still ? content.tasks[index].steps.length : 0);
    setPhase(still ? "waiting" : "working");
  }, [content.tasks]);

  useEffect(() => {
    if (phase !== "working" || active === null) return;
    const total = content.tasks[active].steps.length;
    const timer = window.setTimeout(() => {
      if (step + 1 >= total) setPhase("waiting");
      setStep(step + 1);
    }, STEP_MS);
    return () => window.clearTimeout(timer);
  }, [phase, step, active, content.tasks]);

  // The first task plays once when the section is reached.
  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (!started.current) give(0);
    }, { threshold: 0.45 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [give]);

  const task = active === null ? null : content.tasks[active];
  const ready = phase === "waiting" || phase === "done";

  return (
    <div ref={root} className={styles.demo}>
      <div className={styles.grid}>
        <div className={styles.card}>
          <h3 className={styles.label}>{content.you}</h3>
          <p className={styles.hint}>{content.hint}</p>
          <div className={styles.asks}>
            {content.tasks.map((item, index) => (
              <button key={item.ask} type="button" className={styles.ask} aria-pressed={active === index} onClick={() => give(index)}>
                {item.ask}
              </button>
            ))}
          </div>
        </div>

        <div className={`${styles.card} ${styles.employee}`}>
          <div className={`${styles.screen} ${styles[`screen_${phase}`]}`}><Agent phase={phase} /></div>
          <div className={styles.employeeHead}>
            <h3 className={styles.label}>{content.employee}</h3>
            <span className={`${styles.state} ${styles[`state_${phase}`]}`}>{content.states[phase]}</span>
          </div>
          <ol className={styles.steps}>
            {(task ?? content.tasks[0]).steps.map((text, index) => {
              const state = !task || index > step ? "next" : index < step ? "past" : "now";
              return <li key={text} className={styles[state]}><i aria-hidden="true" />{text}</li>;
            })}
          </ol>
        </div>

        <div className={`${styles.card} ${styles.outcome}`} aria-live="polite">
          <h3 className={styles.label}>{content.outcome}</h3>
          {ready && task ? (
            <div key={active} className={styles.result}>
              <strong>{task.result}</strong>
              <p>{task.detail}</p>
              {phase === "done"
                ? <p className={styles.approved}>{task.approved}</p>
                : <button type="button" className={styles.approve} onClick={() => setPhase("done")}>{task.approve}</button>}
            </div>
          ) : <p className={styles.empty}>{content.empty}</p>}
        </div>
      </div>
      <p className={styles.note}>{content.note}</p>
    </div>
  );
}
