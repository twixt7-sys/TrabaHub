import { motion } from "framer-motion";
import { CalendarDays, MapPin } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { api } from "../api/client";
import type { Announcement, AnnouncementListResponse, LookupItem } from "../api/types";

function fmt(d: string | null) {
  if (!d) return "—";
  try {
    return new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(new Date(d));
  } catch {
    return d;
  }
}

export function AnnouncementsPage() {
  const [categories, setCategories] = useState<LookupItem[]>([]);
  const [activeCategoryId, setActiveCategoryId] = useState<number | null>(null);
  const [data, setData] = useState<AnnouncementListResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get<LookupItem[]>("/announcements/categories").then((r) => setCategories(r.data));
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const qs = activeCategoryId === null ? "" : `?category_id=${activeCategoryId}`;
      const { data: d } = await api.get<AnnouncementListResponse>(`/announcements${qs}`);
      if (!cancelled) {
        setData(d);
        setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [activeCategoryId]);

  const tabs = useMemo(
    () => [{ key: "all", label: "All", categoryId: null as number | null }, ...categories.map((c) => ({ key: String(c.id), label: c.name, categoryId: c.id }))],
    [categories],
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-display text-3xl font-bold text-ink-900">PESO announcements</h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        Official-style notices grouped by type. Dates and locations are shown as published.
      </p>

      <div className="mt-8 flex gap-2 overflow-x-auto pb-2 scrollbar-thin">
        {tabs.map((t) => {
          const selected =
            (t.categoryId === null && activeCategoryId === null) || t.categoryId === activeCategoryId;
          return (
            <button
              key={t.key}
              type="button"
              onClick={() => setActiveCategoryId(t.categoryId)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
                selected
                  ? "bg-brand-600 text-white shadow-md"
                  : "bg-white text-slate-700 border border-slate-200 hover:border-brand-300"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-brand-200 border-t-brand-600" />
        </div>
      ) : (
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {(data?.items ?? []).map((a: Announcement, idx: number) => (
            <motion.li
              key={a.id}
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.03 }}
              className="rounded-2xl border border-slate-100 bg-white p-5 shadow-card"
            >
              <p className="text-xs font-bold uppercase tracking-wide text-sky-700">{a.category_name}</p>
              <h2 className="mt-2 font-display text-lg font-semibold text-ink-900">{a.title}</h2>
              <dl className="mt-4 grid gap-2 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <CalendarDays className="h-4 w-4 text-slate-400" aria-hidden />
                  <dt className="sr-only">Published</dt>
                  <dd>Published {fmt(a.date_published)}</dd>
                </div>
                {a.event_date ? (
                  <div className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-brand-500" aria-hidden />
                    <dt className="sr-only">Event</dt>
                    <dd>Activity {fmt(a.event_date)}</dd>
                  </div>
                ) : null}
                {a.location ? (
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-slate-400" aria-hidden />
                    <dt className="sr-only">Location</dt>
                    <dd>{a.location}</dd>
                  </div>
                ) : null}
              </dl>
              <p className="mt-3 text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">{a.caption}</p>
            </motion.li>
          ))}
        </ul>
      )}

      {!loading && data && data.items.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-dashed border-slate-200 bg-white py-12 text-center text-slate-500">
          No announcements in this category.
        </p>
      ) : null}
    </div>
  );
}
