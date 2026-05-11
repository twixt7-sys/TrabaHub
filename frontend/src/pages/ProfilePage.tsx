import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { api } from "../api/client";
import type { Profile } from "../api/types";
import { Button } from "../components/Button";
import { LoadingSpinner } from "../components/LoadingSpinner";
import { PageContainer } from "../components/PageContainer";
import { useAuth } from "../context/AuthContext";
import { formControlClass, formLabelClass } from "../ui/formStyles";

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
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <PageContainer width="narrow" className="py-10">
      <h1 className="font-display text-3xl font-bold text-ink-900">Your profile</h1>
      <p className="mt-2 text-slate-600">Update your details. This information is not sent to employers automatically.</p>

      <motion.form
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={onSave}
        className="th-panel mt-8 space-y-4 p-6"
      >
        {msg ? <p className="text-sm font-medium text-emerald-700">{msg}</p> : null}
        {err ? <p className="text-sm font-medium text-red-600">{err}</p> : null}

        <div>
          <label className={formLabelClass}>Full name</label>
          <input
            required
            className={formControlClass}
            value={form.full_name ?? ""}
            onChange={(e) => setForm((f) => ({ ...f, full_name: e.target.value }))}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={formLabelClass}>Date of birth</label>
            <input
              required
              type="date"
              className={formControlClass}
              value={form.birthdate?.slice(0, 10) ?? ""}
              onChange={(e) => setForm((f) => ({ ...f, birthdate: e.target.value }))}
            />
          </div>
          <div>
            <label className={formLabelClass}>Gender</label>
            <select
              className={formControlClass}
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
          <label className={formLabelClass}>Email</label>
          <input
            required
            type="email"
            className={formControlClass}
            value={form.email ?? ""}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          />
        </div>
        <div>
          <label className={formLabelClass}>Phone</label>
          <input
            type="tel"
            className={formControlClass}
            value={form.phone_number ?? ""}
            onChange={(e) => setForm((f) => ({ ...f, phone_number: e.target.value }))}
          />
        </div>
        <div>
          <label className={formLabelClass}>Home address</label>
          <textarea
            rows={3}
            className={formControlClass}
            value={form.home_address ?? ""}
            onChange={(e) => setForm((f) => ({ ...f, home_address: e.target.value }))}
          />
        </div>
        <Button type="submit" className="w-full" disabled={saving}>
          {saving ? "Saving…" : "Save changes"}
        </Button>
      </motion.form>
    </PageContainer>
  );
}
