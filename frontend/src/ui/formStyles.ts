/**
 * Shared Tailwind class strings for form controls across the app.
 * Keeps focus rings, borders, and glass surfaces consistent (DRY).
 */

const controlBase =
  "mt-1 w-full rounded-xl border border-slate-200/90 px-3 py-2.5 text-sm text-ink-900 shadow-sm shadow-slate-900/[0.02] outline-none backdrop-blur-sm transition-[border-color,box-shadow] ring-brand-400/15 focus:border-brand-400 focus:ring-4";

/** Uppercase label style used under field groups and in modals. */
export const formLabelClass =
  "block text-xs font-semibold uppercase tracking-wide text-slate-500";

/**
 * Default text input / textarea / select: light glass on the gridded page background.
 */
export const formControlClass = `${controlBase} bg-white/85`;

/** Muted field surface for controls inside dense panels (e.g. job search strip). */
export const formControlMutedClass = `${controlBase} bg-slate-50/80`;
