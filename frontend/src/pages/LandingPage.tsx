import { motion } from "framer-motion";
import { ArrowRight, Briefcase, ShieldCheck, Sparkles } from "lucide-react";
import { useState } from "react";
import { Navigate } from "react-router-dom";
import { api } from "../api/client";
import { Button } from "../components/Button";
import { Modal } from "../components/Modal";
import { useAuth } from "../context/AuthContext";

export function LandingPage() {
  const { token, loading, login, register, error, clearError } = useAuth();
  const [loginOpen, setLoginOpen] = useState(false);
  const [registerOpen, setRegisterOpen] = useState(false);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotStep, setForgotStep] = useState<"email" | "reset">("email");
  const [fpEmail, setFpEmail] = useState("");
  const [fpCode, setFpCode] = useState("");
  const [fpPass, setFpPass] = useState("");
  const [fpConfirm, setFpConfirm] = useState("");
  const [fpMsg, setFpMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const [lEmail, setLEmail] = useState("");
  const [lPass, setLPass] = useState("");

  const [rName, setRName] = useState("");
  const [rBirth, setRBirth] = useState("");
  const [rEmail, setREmail] = useState("");
  const [rPass, setRPass] = useState("");
  const [rAgree, setRAgree] = useState(false);

  if (!loading && token) {
    return <Navigate to="/home" replace />;
  }

  async function onLogin(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      await login(lEmail, lPass);
      setLoginOpen(false);
    } finally {
      setBusy(false);
    }
  }

  async function onRegister(e: React.FormEvent) {
    e.preventDefault();
    if (!rAgree) return;
    setBusy(true);
    try {
      await register({
        full_name: rName,
        birthdate: rBirth,
        email: rEmail,
        password: rPass,
      });
      setRegisterOpen(false);
    } finally {
      setBusy(false);
    }
  }

  async function onForgotEmail(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setFpMsg(null);
    try {
      await api.post("/forgot-password", { email: fpEmail });
      setFpMsg("If that email is registered, a reset code has been sent. Check your inbox—or server logs in development.");
      setForgotStep("reset");
    } finally {
      setBusy(false);
    }
  }

  async function onForgotReset(e: React.FormEvent) {
    e.preventDefault();
    if (fpPass !== fpConfirm) {
      setFpMsg("Passwords do not match.");
      return;
    }
    setBusy(true);
    setFpMsg(null);
    try {
      await api.post("/reset-password", {
        email: fpEmail,
        code: fpCode,
        new_password: fpPass,
      });
      setFpMsg("Password updated. You can sign in.");
      setForgotOpen(false);
      setForgotStep("email");
      setFpCode("");
      setFpPass("");
      setFpConfirm("");
      setLoginOpen(true);
    } catch {
      setFpMsg("Invalid or expired code. Try requesting a new one.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(14,165,233,0.25),transparent)]" />
      <div className="pointer-events-none absolute -right-40 top-40 h-96 w-96 rounded-full bg-brand-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-sky-100/40 blur-3xl" />

      <header className="relative mx-auto flex max-w-6xl items-center justify-between px-4 py-6">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white font-display font-bold shadow-soft">
            TH
          </div>
          <span className="font-display text-xl font-semibold text-ink-900">TrabaHub</span>
        </div>
        <div className="flex gap-2">
          <Button type="button" variant="secondary" onClick={() => { clearError(); setLoginOpen(true); }}>
            Sign in
          </Button>
          <Button type="button" onClick={() => { clearError(); setRegisterOpen(true); }}>
            Create account
          </Button>
        </div>
      </header>

      <section className="relative mx-auto max-w-6xl px-4 pb-24 pt-8 md:pt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-200/60 bg-white/70 px-3 py-1 text-xs font-medium text-brand-800 shadow-sm backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
            Job listings &amp; PESO announcements
          </p>
          <h1 className="font-display text-4xl font-bold tracking-tight text-ink-900 sm:text-5xl lg:text-6xl">
            Your bridge to{" "}
            <span className="bg-gradient-to-r from-brand-600 to-sky-500 bg-clip-text text-transparent">
              meaningful work
            </span>
          </h1>
          <p className="mt-6 text-lg text-slate-600 leading-relaxed">
            Browse opportunities, read PESO advisories, and connect with employers using the contact details
            provided—applications happen outside the platform, the way many communities already hire.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button type="button" className="px-6 py-3 text-base" onClick={() => setRegisterOpen(true)}>
              Get started
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
            <Button type="button" variant="secondary" className="px-6 py-3 text-base" onClick={() => setLoginOpen(true)}>
              I have an account
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="mt-16 grid gap-4 sm:grid-cols-3"
        >
          {[
            { icon: Briefcase, title: "Curated listings", text: "Search by title, employer, industry, and employment type." },
            { icon: ShieldCheck, title: "Privacy-aware", text: "You control your profile. We focus on information, not in-app applications." },
            { icon: Sparkles, title: "PESO-ready", text: "Job fairs, SRA, initiatives, and labor advisories in one place." },
          ].map(({ icon: Icon, title, text }, i) => (
            <motion.div
              key={title}
              whileHover={{ y: -4 }}
              className="rounded-2xl border border-slate-100 bg-white/80 p-5 shadow-soft backdrop-blur"
              transition={{ delay: i * 0.05 }}
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                <Icon className="h-5 w-5" aria-hidden />
              </div>
              <h3 className="font-display font-semibold text-ink-900">{title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{text}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <Modal open={loginOpen} onClose={() => setLoginOpen(false)} title="Sign in">
        <form className="space-y-4" onSubmit={onLogin}>
          {error ? <p className="text-sm text-red-600">{error}</p> : null}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">Email</label>
            <input
              required
              type="email"
              autoComplete="email"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2.5 text-sm outline-none ring-brand-400/30 focus:border-brand-400 focus:ring-4"
              value={lEmail}
              onChange={(e) => setLEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">Password</label>
            <input
              required
              type="password"
              autoComplete="current-password"
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2.5 text-sm outline-none ring-brand-400/30 focus:border-brand-400 focus:ring-4"
              value={lPass}
              onChange={(e) => setLPass(e.target.value)}
            />
          </div>
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              className="text-sm font-medium text-brand-700 hover:underline"
              onClick={() => {
                setLoginOpen(false);
                setForgotOpen(true);
                setForgotStep("email");
                setFpEmail(lEmail);
              }}
            >
              Forgot password?
            </button>
          </div>
          <Button type="submit" className="w-full" disabled={busy}>
            {busy ? "Signing in…" : "Sign in"}
          </Button>
        </form>
      </Modal>

      <Modal open={registerOpen} onClose={() => setRegisterOpen(false)} title="Create account" wide>
        <form className="space-y-4" onSubmit={onRegister}>
          {error ? <p className="text-sm text-red-600">{error}</p> : null}
          <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-sm text-slate-700 leading-relaxed">
            <p className="font-semibold text-ink-900">Data privacy notice</p>
            <p className="mt-2">
              TrabaHub collects the information you provide to operate your account and display your profile to you.
              We do not process job applications on your behalf. Employers receive your outreach directly when you
              contact them outside this site.
            </p>
            <label className="mt-3 flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                className="mt-1 h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
                checked={rAgree}
                onChange={(e) => setRAgree(e.target.checked)}
              />
              <span>I have read and agree to this notice.</span>
            </label>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">Full name</label>
              <input
                required
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none ring-brand-400/30 focus:border-brand-400 focus:ring-4"
                value={rName}
                onChange={(e) => setRName(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">Birthdate</label>
              <input
                required
                type="date"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none ring-brand-400/30 focus:border-brand-400 focus:ring-4"
                value={rBirth}
                onChange={(e) => setRBirth(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">Email</label>
              <input
                required
                type="email"
                autoComplete="email"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none ring-brand-400/30 focus:border-brand-400 focus:ring-4"
                value={rEmail}
                onChange={(e) => setREmail(e.target.value)}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">Password</label>
              <input
                required
                minLength={8}
                type="password"
                autoComplete="new-password"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none ring-brand-400/30 focus:border-brand-400 focus:ring-4"
                value={rPass}
                onChange={(e) => setRPass(e.target.value)}
              />
              <p className="mt-1 text-xs text-slate-500">At least 8 characters.</p>
            </div>
          </div>
          <Button type="submit" className="w-full" disabled={busy || !rAgree}>
            {busy ? "Creating…" : "Create account"}
          </Button>
        </form>
      </Modal>

      <Modal open={forgotOpen} onClose={() => { setForgotOpen(false); setForgotStep("email"); }} title="Reset password" wide>
        {forgotStep === "email" ? (
          <form className="space-y-4" onSubmit={onForgotEmail}>
            <p className="text-sm text-slate-600">Enter the email for your account. We will send a short reset code.</p>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">Email</label>
              <input
                required
                type="email"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none ring-brand-400/30 focus:border-brand-400 focus:ring-4"
                value={fpEmail}
                onChange={(e) => setFpEmail(e.target.value)}
              />
            </div>
            <Button type="submit" className="w-full" disabled={busy}>
              {busy ? "Sending…" : "Send reset code"}
            </Button>
          </form>
        ) : (
          <form className="space-y-4" onSubmit={onForgotReset}>
            {fpMsg ? <p className="text-sm text-brand-800">{fpMsg}</p> : null}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">Reset code</label>
              <input
                required
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none ring-brand-400/30 focus:border-brand-400 focus:ring-4"
                value={fpCode}
                onChange={(e) => setFpCode(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">New password</label>
              <input
                required
                minLength={8}
                type="password"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none ring-brand-400/30 focus:border-brand-400 focus:ring-4"
                value={fpPass}
                onChange={(e) => setFpPass(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-500">Confirm password</label>
              <input
                required
                minLength={8}
                type="password"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none ring-brand-400/30 focus:border-brand-400 focus:ring-4"
                value={fpConfirm}
                onChange={(e) => setFpConfirm(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <Button type="button" variant="secondary" className="flex-1" onClick={() => setForgotStep("email")}>
                Back
              </Button>
              <Button type="submit" className="flex-1" disabled={busy}>
                {busy ? "Saving…" : "Update password"}
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
