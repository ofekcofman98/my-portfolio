"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { getTechUsage } from "@/src/data/techEvidence";
import { TechLogo } from "./TechLogo";

interface TechDialogProps {
  name: string | null;
  onClose: () => void;
}

// Native <dialog>: the browser handles the focus trap, Escape and returning
// focus to the technology that opened it.
export const TechDialog = ({ name, onClose }: TechDialogProps) => {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (name) ref.current?.showModal();
  }, [name]);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      aria-labelledby="tech-dialog-title"
      className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-xl border border-line-strong bg-surface-card text-foreground shadow-2xl backdrop:bg-black/60"
    >
      {name && (
        <div className="p-6">
          <div className="flex items-center gap-3 mb-5">
            <TechLogo name={name} />
            <div className="flex-grow">
              <h3 id="tech-dialog-title" className="text-xl font-bold">
                {name}
              </h3>
              <p className="text-sm text-muted">Where I used it</p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="p-2 text-muted hover:text-foreground transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <ul className="space-y-3">
            {getTechUsage(name).map((usage) => (
              <li key={usage.href}>
                <Link
                  href={usage.href}
                  onClick={close}
                  className="group flex items-center gap-4 p-4 rounded-lg bg-surface-raised border border-line-subtle hover:border-line-strong transition-colors"
                >
                  <span className="flex-grow">
                    <span className="block text-xs text-muted mb-0.5">{usage.kind}</span>
                    <span className="block font-semibold">{usage.title}</span>
                    <span className="block text-sm text-muted mt-1">{usage.note}</span>
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0 text-muted group-hover:translate-x-1 transition-transform" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </dialog>
  );
};
