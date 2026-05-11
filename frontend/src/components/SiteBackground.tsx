/**
 * Fixed decorative layers behind routed content: layered grids and soft brand washes.
 * Pointer events disabled so it never blocks interaction. Complements the fine grid on `body`
 * in `index.css` (dual-scale grid reads as “modern studio” without busy noise).
 */
export function SiteBackground() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden
    >
      {/* Coarser overlay grid (masked so edges fade; avoids a hard spreadsheet frame). */}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgb(148 163 184 / 0.2) 1px, transparent 1px),
            linear-gradient(to bottom, rgb(148 163 184 / 0.2) 1px, transparent 1px)
          `,
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 85% 70% at 50% 25%, black 15%, transparent 72%)",
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_55%_at_50%_-8%,rgba(14,165,233,0.12),transparent_58%)]" />
      <div className="absolute -right-32 top-1/4 h-[28rem] w-[28rem] rounded-full bg-brand-300/14 blur-3xl" />
      <div className="absolute -left-24 bottom-0 h-[22rem] w-[22rem] rounded-full bg-sky-200/18 blur-3xl" />
    </div>
  );
}
