import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { api } from "../api/client";
import type { Profile } from "../api/types";
import { Button } from "../components/Button";
import { useAuth } from "../context/AuthContext";

const GENDERS = ["", "Male", "Female", "Other", "Prefer not to say"];

export function ProfilePage() {
  const { refreshProfile } = useAuth();
  const [form, setForm] = useState<Partial<Profile>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data } = await api.get<Profile>("/profile");
      if (!cancelled) {
        setForm(data);
        setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  async function onSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMsg(null);
    setErr(null);
    try {
      const payload = {
        full_name: form.full_name,
        birthdate: form.birthdate,
        gender: form.gender || null,
        email: form.email,
        phone_number: form.phone_number || null,
        home_address: form.home_address || null,
      };
      const { data } = await api.put<Profile>("/profile", payload);
      setForm(data);
      await refreshProfile();
      setMsg("Profile saved.");
    } catch (e) {
      const d = (e as { response?: { data?: { detail?: string } } }).response?.data?.detail;
      setErr(typeof d === "string" ? d : "Could not save changes.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-brand-200 border-t-brand-600" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-10">
      <h1 className="font-display text-3xl font-bold text-ink-900">Your profile</h1>
      <p className="mt-2 text-slate-600">Update your details. This information is not sent to employers automatically.</p>

      <motion.form
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={onSave}
        className="mt-8 space-y-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-card"
      >
        {msg ? <p className="text-sm font-medium text-emerald-700">{msg}</p> : null}
        {err ? <p className="text-sm font-medium text-red-600">{err}</p> : null}

        <div>
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Full name</label>
          <input
            required
            className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand-400 focus:ring-4 ring-brand-400/20"
            value={form.full_name ?? ""}
            onChange={(e) => setForm((f) => ({ ...f, full_name: e.target.value }))}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Date of birth</label>
            <input
              required
              type="date"
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand-400 focus:ring-4 ring-brand-400/20"
              value={form.birthdate?.slice(0, 10) ?? ""}
              onChange={(e) => setForm((f) => ({ ...f, birthdate: e.target.value }))}
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Gender</label>
            <select
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand-400 focus:ring-4 ring-brand-400/20"
              value={form.gender ?? ""}
              onChange={(e) => setForm((f) => ({ ...f, gender: e.target.value || null }))}
            >
              {GENDERS.map((g) => (
                <option key={g || "unspecified"} value={g}>
                  {g || "Not specified"}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Email</label>
          <input
            required
            type="email"
            className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand-400 focus:ring-4 ring-brand-400/20"
            value={form.email ?? ""}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          />
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Phone</label>
          <input
            type="tel"
            className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand-400 focus:ring-4 ring-brand-400/20"
            value={form.phone_number ?? ""}
            onChange={(e) => setForm((f) => ({ ...f, phone_number: e.target.value }))}
          />
        </div>
        <div>
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Home address</label>
          <textarea
            rows={3}
            className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-brand-400 focus:ring-4 ring-brand-400/20"
            value={form.home_address ?? ""}
            onChange={(e) => setForm((f) => ({ ...f, home_address: e.target.value }))}
          />
        </div>
        <Button type="submit" className="w-full" disabled={saving}>
          {saving ? "Saving…" : "Save changes"}
        </Button>
      </motion.form>
    </div>
  );
}
