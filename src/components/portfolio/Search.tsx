"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { Search as SearchIcon } from "lucide-react";
import { search } from "@/src/data/search";

export const Search = () => {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const options = useRef<(HTMLAnchorElement | null)[]>([]);

  const results = search(query);
  const showPanel = isOpen && query.trim() !== "";
  const showResults = showPanel && results.length > 0;

  // Bring the results into view if they open below the visible part of the page.
  useEffect(() => {
    if (showPanel) panel.current?.scrollIntoView({ block: "nearest" });
  }, [showPanel, results.length]);

  const move = (index: number) => {
    setActive(index);
    options.current[index]?.scrollIntoView({ block: "nearest" });
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      setIsOpen(false);
    } else if (showResults && e.key === "ArrowDown") {
      e.preventDefault();
      move((active + 1) % results.length);
    } else if (showResults && e.key === "ArrowUp") {
      e.preventDefault();
      move((active - 1 + results.length) % results.length);
    } else if (showResults && e.key === "Enter" && !e.nativeEvent.isComposing) {
      e.preventDefault();
      options.current[active]?.click();
    }
  };

  return (
    <div
      className="relative w-full max-w-md text-left"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setIsOpen(false);
      }}
    >
      <SearchIcon
        className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted pointer-events-none"
        aria-hidden="true"
      />
      <input
        type="text"
        role="combobox"
        aria-label="Search my work by technology, company or topic"
        aria-expanded={showResults}
        aria-controls="search-results"
        aria-autocomplete="list"
        aria-activedescendant={showResults ? `search-result-${active}` : undefined}
        autoComplete="off"
        enterKeyHint="go"
        placeholder="Search my work: Python, agents, SQL…"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setActive(0);
          setIsOpen(true);
        }}
        onFocus={() => setIsOpen(true)}
        onKeyDown={onKeyDown}
        className="w-full pl-12 pr-4 py-3 rounded-lg bg-surface-card border border-line-subtle text-foreground placeholder:text-muted hover:border-line-strong focus:border-foreground outline-none transition-colors"
      />

      <p role="status" className="sr-only">
        {showPanel ? `${results.length} ${results.length === 1 ? "result" : "results"}` : ""}
      </p>

      {showPanel && (
        <div
          ref={panel}
          // Keep focus in the field, so a click on a result is not lost to the blur handler.
          onMouseDown={(e) => e.preventDefault()}
          className="absolute inset-x-0 top-full mt-2 scroll-mb-4 max-h-80 overflow-y-auto rounded-lg border border-line-strong bg-surface-card shadow-2xl"
        >
          {results.length > 0 ? (
            <div id="search-results" role="listbox" aria-label="Search results" className="p-2">
              {results.map((result, index) => (
                <Link
                  key={result.href}
                  id={`search-result-${index}`}
                  ref={(element) => {
                    options.current[index] = element;
                  }}
                  role="option"
                  aria-selected={index === active}
                  tabIndex={-1}
                  href={result.href}
                  // Only real mouse movement selects, not the page scrolling under a still cursor.
                  onMouseMove={(e) => {
                    if (e.movementX !== 0 || e.movementY !== 0) setActive(index);
                  }}
                  onClick={() => setIsOpen(false)}
                  className={`block rounded-md px-3 py-2.5 ${index === active ? "bg-surface-raised" : ""}`}
                >
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="font-semibold truncate">{result.title}</span>
                    <span className="shrink-0 text-xs text-muted">{result.kind}</span>
                  </span>
                  <span className="text-sm text-muted line-clamp-1">{result.snippet}</span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="p-4 text-sm text-muted">
              No matches for “{query.trim()}”. Try a technology, a company or a role.
            </p>
          )}
        </div>
      )}
    </div>
  );
};
