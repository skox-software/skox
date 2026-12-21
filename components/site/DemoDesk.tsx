"use client";

import { useState } from "react";
import { DeskMockup } from "@/components/site/DeskMockup";
import type { DemoScenario } from "@/content/demos";
import { track } from "@/lib/track";

type Choice = "do" | "change" | "hold";

const RESULT: Record<Choice, (action: string) => string> = {
  do: (action) => `${action}: done. On a real desk this is the one step a person takes, and nothing goes out until someone presses it.`,
  change: () => "Sent back with your note. The desk redrafts it and it comes back to you.",
  hold: () => "Held. Nothing goes out. It waits on your desk until you decide.",
};

/**
 * A /demo page's desk: tabs when the demo has more than one job, the sample
 * run, and the decision it stops at. The choice changes nothing anywhere;
 * it shows what happens on a real desk.
 */
export function DemoDesk({ demo, scenarios, initial = 0 }: { demo: string; scenarios: DemoScenario[]; initial?: number }) {
  const [active, setActive] = useState(initial);
  const [choice, setChoice] = useState<Choice | null>(null);
  const scenario = scenarios[active];

  function pick(c: Choice) {
    setChoice(c);
    track("demo_decision", { demo, job: scenario.key, choice: c });
  }

  return (
    <div className="demo-desk">
      {scenarios.length > 1 && (
        <div className="demo-tabs" role="tablist" aria-label="Pick a job">
          {scenarios.map((s, i) => (
            <button
              key={s.key}
              type="button"
              role="tab"
              id={`demo-tab-${s.key}`}
              aria-selected={i === active}
              aria-controls="demo-panel"
              className={i === active ? "on" : undefined}
              onClick={() => {
                setActive(i);
                setChoice(null);
                track("demo_tab", { demo, job: s.key });
              }}
            >
              {s.tab}
            </button>
          ))}
        </div>
      )}
      <div id="demo-panel" role={scenarios.length > 1 ? "tabpanel" : undefined} aria-labelledby={scenarios.length > 1 ? `demo-tab-${scenario.key}` : undefined}>
        <DeskMockup key={scenario.key} mock={scenario.mock} delay={600} />
      </div>
      <div className="demo-decide">
        <p className="demo-decide-q">
          <b>Your call.</b> {scenario.mock.out.title}
        </p>
        <div className="demo-decide-btns">
          <button type="button" className="btn paper m" aria-pressed={choice === "do"} onClick={() => pick("do")}>
            {scenario.mock.out.action} <span className="dot" />
          </button>
          <button type="button" className="btn ghost m" aria-pressed={choice === "change"} onClick={() => pick("change")}>
            Change something
          </button>
          <button type="button" className="btn ghost m" aria-pressed={choice === "hold"} onClick={() => pick("hold")}>
            Not now
          </button>
        </div>
        <p className="demo-decide-result" aria-live="polite">
          {choice ? RESULT[choice](scenario.mock.out.action) : "It stops here, every time. Pick one to see what happens."}
        </p>
      </div>
    </div>
  );
}
