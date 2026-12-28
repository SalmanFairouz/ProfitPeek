import ThemeToggle from './ThemeToggle';

/** Two-column split used by both auth pages. */
export default function AuthLayout({ children }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      <aside className="hidden flex-col justify-between bg-gradient-to-b from-hero-from to-hero-to p-14 text-brand-50 lg:flex">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid h-9 w-9 place-items-center rounded-xl bg-logo-tile"
          >
            <img src="/logo-mark.png" alt="" className="h-6 w-6" />
          </span>
          <span className="text-[17px] font-semibold tracking-tight">Profit Peak</span>
        </div>

        <div className="flex max-w-md flex-col gap-6">
          <h1 className="text-[42px] font-semibold leading-[1.1] tracking-tight text-pretty">
            Income statements, keyed in for you.
          </h1>
          <p className="text-base leading-relaxed text-brand-100">
            Drop a PDF, get structured financials in seconds — every figure scored by extraction confidence so you know
            exactly what to double-check.
          </p>
        </div>

        <p className="text-[12px] text-brand-200">Built, checked and deployed to Azure by GitHub Actions</p>
      </aside>

      <main className="relative grid place-items-center bg-surface px-6 py-12">
        <ThemeToggle className="absolute right-3 top-3 grid" />
        <div className="w-full max-w-sm animate-rise">{children}</div>
      </main>
    </div>
  );
}
