"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { motion } from "motion/react";
import { complete, prompt, run, type Line } from "@/lib/terminal";

interface Entry {
  id: number;
  input?: string;
  lines: Line[];
}

const greeting: Entry = {
  id: 0,
  lines: [{ text: "This portfolio also takes commands. Type help, or use one of the shortcuts below." }],
};

const shortcuts = ["help", "about", "projects", "skills", "github", "contact", "clear"];

export function Terminal() {
  const router = useRouter();
  const [entries, setEntries] = useState<Entry[]>([greeting]);
  const [value, setValue] = useState("");
  const history = useRef<string[]>([]);
  const cursor = useRef(0);
  const nextId = useRef(1);
  const screen = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const s = screen.current;
    if (s) s.scrollTop = s.scrollHeight;
  }, [entries]);

  const execute = (raw: string) => {
    const input = raw.trim();
    if (input) history.current.push(input);
    cursor.current = history.current.length;
    setValue("");
    const result = run(input);
    if (result.type === "clear") return setEntries([]);
    const id = nextId.current++;
    setEntries((all) => [...all, { id, input, lines: result.lines }]);
    if (result.type === "open") setTimeout(() => router.push(result.href), 500);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    const past = history.current;
    if (e.key === "Enter") {
      e.preventDefault();
      execute(value);
    } else if (e.key === "ArrowUp" && past.length) {
      e.preventDefault();
      cursor.current = Math.max(0, cursor.current - 1);
      setValue(past[cursor.current] ?? "");
    } else if (e.key === "ArrowDown" && past.length) {
      e.preventDefault();
      cursor.current = Math.min(past.length, cursor.current + 1);
      setValue(past[cursor.current] ?? "");
    } else if (e.key === "Tab" && !e.shiftKey && value && complete(value) !== value) {
      e.preventDefault();
      setValue(complete(value));
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setEntries([]);
    }
  };

  return (
    <section id="terminal" aria-labelledby="terminal-title" className="section border-t border-line">
      <div className="shell grid gap-x-12 gap-y-10 lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-4">
          <h2 id="terminal-title" className="display text-[clamp(2.25rem,4vw,3.6rem)]">
            Prefer a prompt?
          </h2>
          <p className="mt-5 max-w-sm">Everything on this page, without the scrolling. Arrow keys walk through your history and Tab completes a command.</p>
        </div>

        <div className="min-w-0 lg:col-span-8">
          <div
            className="flex h-[27rem] flex-col overflow-hidden rounded-md border border-line bg-[#0f1013] font-mono text-[0.85rem] leading-relaxed transition-colors focus-within:border-volt sm:text-[0.92rem]"
            onClick={() => {
              if (!window.getSelection()?.toString()) field.current?.focus({ preventScroll: true });
            }}
          >
            <div ref={screen} role="log" aria-label="Terminal output" tabIndex={0} className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 [scrollbar-color:var(--color-line)_transparent] [scrollbar-width:thin] sm:p-6">
              {entries.map((entry) => (
                <div key={entry.id} className="mb-4">
                  {entry.input !== undefined ? (
                    <p className="text-paper">
                      <Prompt /> {entry.input}
                    </p>
                  ) : null}
                  {entry.lines.map((line, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.035, duration: 0.2 }}
                      className={`grid ${line.key ? "sm:grid-cols-[9.5rem_1fr]" : ""} ${line.tone === "error" ? "text-[#ff9c8f]" : line.tone === "muted" ? "text-fog" : "text-mist"}`}
                    >
                      {line.key ? <span className="text-volt-soft">{line.key}</span> : null}
                      {line.href ? (
                        <a
                          href={line.href}
                          {...(line.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="justify-self-start break-words underline decoration-line underline-offset-4 hover:text-paper hover:decoration-volt-soft"
                        >
                          {line.text}
                        </a>
                      ) : (
                        <span>{line.text}</span>
                      )}
                    </motion.div>
                  ))}
                </div>
              ))}
              <label className="flex items-baseline gap-2 text-paper">
                <Prompt />
                <span className="sr-only">Terminal command</span>
                <input
                  ref={field}
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  onKeyDown={onKeyDown}
                  autoComplete="off"
                  autoCapitalize="none"
                  autoCorrect="off"
                  spellCheck={false}
                  enterKeyHint="go"
                  className="min-w-0 flex-1 bg-transparent text-base text-paper caret-volt-soft outline-none sm:text-[0.92rem]"
                />
              </label>
            </div>
            <ul aria-label="Shortcuts" className="flex shrink-0 gap-1 overflow-x-auto border-t border-line p-2 [scrollbar-width:none]">
              {shortcuts.map((c) => (
                <li key={c}>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      execute(c);
                    }}
                    className="min-h-11 rounded-[4px] px-3 text-fog transition-colors hover:bg-slate hover:text-paper"
                  >
                    {c}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Prompt() {
  return (
    <span className="shrink-0">
      <span className="hidden text-volt-soft sm:inline">{prompt}</span>
      <span className="text-fog"> $</span>
    </span>
  );
}
