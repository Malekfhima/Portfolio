import type { ReactNode } from "react";

export function PageHeader({ code, title, children }: { code: string; title: string; children?: ReactNode }) {
  return (
    <header className="shell pb-10 pt-32">
      <p className="label">
        <span className="status-dot me-2" aria-hidden="true" />
        {code}
      </p>
      <h1 className="mt-4 text-4xl font-bold sm:text-5xl">{title}</h1>
      {children && <p className="mt-4 max-w-2xl text-mist">{children}</p>}
      <div className="mt-8 h-px bg-gradient-to-r from-cyan/60 via-line to-transparent rtl:bg-gradient-to-l" />
    </header>
  );
}

export function SectionTitle({ label, title }: { label: string; title: string }) {
  return (
    <div className="mb-6">
      <p className="label">{label}</p>
      <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">{title}</h2>
    </div>
  );
}

/** Marks information that has not been provided, so it is never mistaken for fact. */
export function Placeholder({ children }: { children: ReactNode }) {
  return <span className="inline-block border border-dashed border-signal/60 px-2 py-0.5 font-mono text-xs text-signal">{children}</span>;
}

/** An arrow that points the way the language reads. */
export function Arrow({ back = false }: { back?: boolean }) {
  return <span aria-hidden="true" className="inline-block rtl:-scale-x-100">{back ? "←" : "→"}</span>;
}
