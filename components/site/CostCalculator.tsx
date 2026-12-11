"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { track } from "@/lib/track";
import { home } from "@/content/site";

const copy = home.math.calculator;

/** Whole dollars, US style. */
const usd = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

/**
 * What one office job costs today, in the owner's own numbers, and roughly
 * what a desk would cost under the quarter rule. No fixed price list: the
 * estimate is the visitor's arithmetic, and the review sets the real fee.
 * The button carries the numbers to the review form so nobody types them twice.
 */
export function CostCalculator() {
  const [jobs, setJobs] = useState(40);
  const [minutes, setMinutes] = useState(45);
  const [wage, setWage] = useState<number>(copy.defaultWage);
  const touched = useRef(false);

  const hours = (jobs * minutes) / 60;
  const now = hours * wage;
  const desk = now * 0.25;
  const estimate = `${jobs} jobs a month at about ${minutes} minutes each, ${usd(wage)}/hr`;

  function note() {
    if (touched.current) return;
    touched.current = true;
    track("calculator_used", {});
  }

  const field = (id: string, label: string, value: number, set: (n: number) => void, min: number, max: number, step = 1) => (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => {
          note();
          const n = Number(e.target.value);
          set(Number.isFinite(n) ? Math.min(Math.max(n, 0), max) : 0);
        }}
      />
    </div>
  );

  return (
    <div className="calc" aria-labelledby="calc-title">
      <h3 id="calc-title">{copy.title}</h3>
      <p className="small">{copy.intro}</p>
      <div className="calc-grid">
        {field("calc-jobs", copy.jobs, jobs, setJobs, 1, 5000)}
        {field("calc-minutes", copy.minutes, minutes, setMinutes, 1, 600)}
        {field("calc-wage", copy.wage, wage, setWage, 10, 200, 0.5)}
      </div>
      <div className="calc-out" aria-live="polite">
        <div>
          <span className="small">{copy.nowLabel}</span>
          <strong className="num">{usd(now)}</strong>
          <span className="small">{Math.round(hours)} {copy.hoursUnit}</span>
        </div>
        <div className="desk">
          <span className="small">{copy.deskLabel}</span>
          <strong className="num">~{usd(desk)}</strong>
          <span className="small">{copy.deskUnit}</span>
        </div>
      </div>
      <p className="small source">{copy.note}</p>
      <Link
        className="btn blue"
        href={`/review?estimate=${encodeURIComponent(estimate)}`}
        data-cta="calculator"
        onClick={() => track("calculator_to_review", { jobs, minutes })}
      >
        {copy.cta} <span className="dot" />
      </Link>
    </div>
  );
}
