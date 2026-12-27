"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { Mic } from "lucide-react";

const names = ["Alex Morgan", "David Miller", "Rachel Green", "Sarah Cohen"];
const columns = ["Question 1", "Question 2", "Question 3"];
const tiers = ["Exact", "Phonetic", "Fuzzy", "Meaning", "LLM"];
const initialCells = [
  ["88", "", ""],
  ["74", "", ""],
  ["", "", ""],
  ["91", "", ""],
];

// tier = index of the matching step that finds the row.
const examples = [
  { said: "Reychel Grin, question one, ninety five", row: 2, column: 0, value: "95", tier: 1 },
  { said: "דוד מילר, שאלה שתיים, שמונים", row: 1, column: 1, value: "80", tier: 3 },
  { said: "Sarah Cohen, question three, ninety", row: 3, column: 2, value: "90", tier: 0 },
];

// A scripted illustration of VocalGrid's matching pipeline, not a live connection.
export const LiveTable = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reducedMotion = useReducedMotion();
  const [run, setRun] = useState(0);
  const [typed, setTyped] = useState(0);
  const [checked, setChecked] = useState(0);
  const [cells, setCells] = useState(initialCells);

  const example = examples[run % examples.length];
  const found = checked > example.tier;

  useEffect(() => {
    if (!inView) return;
    const { said, row, column, value, tier } = examples[run % examples.length];
    const fill = () =>
      setCells((current) =>
        current.map((line, r) => line.map((cell, c) => (r === row && c === column ? value : cell)))
      );

    if (reducedMotion) {
      setTyped(said.length);
      setChecked(tier + 1);
      fill();
      return;
    }

    setTyped(0);
    setChecked(0);
    const timers: number[] = [];
    const at = (ms: number, action: () => void) => timers.push(window.setTimeout(action, ms));
    for (let i = 1; i <= said.length; i++) at(i * 40, () => setTyped(i));
    const spoken = said.length * 40 + 350;
    for (let i = 0; i <= tier; i++) at(spoken + i * 550, () => setChecked(i + 1));
    at(spoken + tier * 550 + 350, fill);
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [inView, run, reducedMotion]);

  const next = () => {
    if ((run + 1) % examples.length === 0) setCells(initialCells);
    setRun(run + 1);
  };

  const cellClass = "border border-line-subtle px-3 py-2.5 text-left tabular-nums transition-colors duration-300";

  return (
    <div ref={ref} className="min-w-0">
      <div className="rounded-lg border border-line-subtle bg-surface-raised p-4">
        <div className="flex items-center gap-3 min-h-[3.5rem] mb-4">
          <span className="shrink-0 w-10 h-10 rounded-full bg-foreground text-background flex items-center justify-center">
            <Mic className="w-4 h-4" aria-hidden="true" />
          </span>
          <p className="font-semibold">
            <span className="sr-only">{example.said}</span>
            <span aria-hidden="true" dir="auto">
              {example.said.slice(0, typed)}
            </span>
          </p>
        </div>

        <ol aria-label="Matching steps" className="flex flex-wrap gap-1.5 mb-4 text-sm">
          {tiers.map((tier, index) => {
            const isMatch = found && index === example.tier;
            const missed = index < checked && index < example.tier;
            return (
              <li
                key={tier}
                className={`rounded px-2.5 py-1 border transition-colors duration-300 ${
                  isMatch
                    ? "bg-amber-300 border-amber-300 text-black font-bold"
                    : missed
                      ? "border-line-strong text-muted line-through"
                      : "border-line-subtle text-muted"
                }`}
              >
                {tier}
              </li>
            );
          })}
        </ol>

        <table className="w-full border-collapse text-sm bg-surface-card">
          <thead>
            <tr className="text-muted">
              <th className={`${cellClass} font-semibold`}>Name</th>
              {columns.map((column) => (
                <th key={column} className={`${cellClass} font-semibold`}>
                  <span className="sm:hidden">{column.replace("Question ", "Q")}</span>
                  <span className="hidden sm:inline">{column}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {names.map((name, r) => {
              const rowFound = found && r === example.row;
              return (
                <tr key={name}>
                  <td className={`${cellClass} ${rowFound ? "bg-amber-300/30" : ""}`}>{name}</td>
                  {cells[r].map((cell, c) => {
                    const filled = rowFound && c === example.column && cell !== "";
                    return (
                      <td
                        key={columns[c]}
                        className={`${cellClass} ${filled ? "bg-amber-300 text-black font-bold" : ""}`}
                      >
                        {cell || "–"}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm">
        <span className="text-muted">Illustration of how it finds the right row</span>
        <button type="button" onClick={next} className="font-semibold underline underline-offset-4 py-1">
          Try another example
        </button>
      </div>
    </div>
  );
};
