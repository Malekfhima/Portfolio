"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { useI18n } from "@/i18n/provider";
import { commands, runCommand, type TerminalLine } from "@/lib/terminal";

interface Entry extends TerminalLine {
  id: number;
  input?: boolean;
}

export function Terminal() {
  const { lang, t } = useI18n();
  const [lines, setLines] = useState<Entry[]>(() => [{ id: 0, text: t.terminal.welcome }]);
  const [shown, setShown] = useState(1);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState(-1);
  const output = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);

  // Print queued lines one at a time.
  useEffect(() => {
    if (shown >= lines.length) return;
    const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 55;
    const timer = setTimeout(() => setShown(delay ? shown + 1 : lines.length), delay);
    return () => clearTimeout(timer);
  }, [lines, shown]);

  useEffect(() => {
    output.current?.scrollTo({ top: output.current.scrollHeight });
  }, [shown]);

  function execute(command: string) {
    const result = runCommand(command, lang);
    setValue("");
    setCursor(-1);
    if (command.trim()) setHistory((h) => [command.trim(), ...h].slice(0, 30));
    if (result === "clear") {
      setLines([]);
      setShown(0);
      return;
    }
    const added: Entry[] = [{ id: nextId.current++, text: command, input: true }, ...result.map((l) => ({ ...l, id: nextId.current++ }))];
    setLines((current) => [...current, ...added].slice(-120));
    setShown((current) => Math.min(current, 120 - added.length) + 1);
  }

  function onKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
    e.preventDefault();
    const next = Math.max(-1, Math.min(history.length - 1, cursor + (e.key === "ArrowUp" ? 1 : -1)));
    setCursor(next);
    setValue(next < 0 ? "" : history[next]);
  }

  const submit = (e: FormEvent) => {
    e.preventDefault();
    execute(value);
  };

  return (
    <div className="panel bg-pcb! font-mono text-sm">
      <p className="label mb-3">{t.terminal.title} · <bdi>tty0</bdi></p>
      <div ref={output} role="log" aria-live="polite" aria-label={t.terminal.output} tabIndex={0} data-lenis-prevent className="h-72 overflow-y-auto break-words">
        {lines.slice(0, shown).map((line) => (
          <p key={line.id} dir="auto" className={line.input ? "mt-2 text-cyan" : "text-mist"}>
            {line.input && <bdi dir="ltr" className="me-2 text-signal">visitor@circuit:~$</bdi>}
            {!line.href ? line.text : line.href.startsWith("http") ? (
              <a href={line.href} target="_blank" rel="noreferrer" className="text-ice underline">{line.text}</a>
            ) : (
              <Link href={line.href} className="text-ice underline">{line.text}</Link>
            )}
          </p>
        ))}
      </div>
      <form onSubmit={submit} dir="ltr" className="mt-3 flex items-center gap-2 border-t border-line pt-3">
        <span aria-hidden="true" className="text-signal">$</span>
        <input value={value} onChange={(e) => setValue(e.target.value)} onKeyDown={onKeyDown} aria-label={t.terminal.input} autoComplete="off" autoCapitalize="none" spellCheck={false} maxLength={60} placeholder="help" className="min-h-10 flex-1 min-w-0 bg-transparent text-base text-ice outline-none placeholder:text-steel focus-visible:outline-2" />
        <button type="submit" className="btn btn-ghost min-h-10! px-3!">{t.terminal.run}</button>
      </form>
      <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label={t.terminal.shortcuts} dir="ltr">
        {commands.map((c) => (
          <button key={c} type="button" onClick={() => execute(c)} className="chip-tag min-h-8 hover:border-cyan hover:text-cyan">{c}</button>
        ))}
      </div>
    </div>
  );
}
