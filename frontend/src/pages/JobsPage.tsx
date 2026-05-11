import { motion } from "framer-motion";
import { Briefcase, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { api } from "../api/client";
import type { JobListResponse, LookupItem } from "../api/types";

export function JobsPage() {
  const [params, setParams] = useSearchParams();
  const page = Math.max(1, Number(params.get("page") ?? "1") || 1);
  const search = params.get("q") ?? "";
  const industryId = params.get("industry") ?? "";
  const empId = params.get("emp") ?? "";

  const [data, setData] = useState<JobListResponse | null>(null);
  const [industries, setIndustries] = useState<LookupItem[]>([]);
  const [empTypes, setEmpTypes] = useState<LookupItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [localSearch, setLocalSearch] = useState(search);

  useEffect(() => {
    setLocalSearch(search);
  }, [search]);

  useEffect(() => {
    api.get<LookupItem[]>("/meta/industries").then((r) => setIndustries(r.data));
    api.get<LookupItem[]>("/meta/employment-types").then((r) => setEmpTypes(r.data));
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      const qs = new URLSearchParams();
      qs.set("page", String(page));
      qs.set("page_size", "8");
      if (search.trim()) qs.set("search", search.trim());
      if (industryId) qs.set("industry_id", industryId);
      if (empId) qs.set("employment_type_id", empId);
      const { data: d } = await api.get<JobListResponse>(`/jobs?${qs.toString()}`);
      if (!cancelled) {
        setData(d);
        setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [page, search, industryId, empId]);

  const setFilter = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    next.set("page", "1");
    setParams(next);
  };

  const goPage = (p: number) => {
    const next = new URLSearchParams(params);
    next.set("page", String(p));
    setParams(next);
  };

  const onSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next = new URLSearchParams(params);
    if (localSearch.trim()) next.set("q", localSearch.trim());
    else next.delete("q");
    next.set("page", "1");
    setParams(next);
  };

  const cards = useMemo(() => data?.items ?? [], [data]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-ink-900">Job listings</h1>
          <p className="mt-1 text-slate-600">Search by title or employer, then refine by industry and employment type.</p>
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-slate-100 bg-white p-4 shadow-soft md:p-6">
        <form onSubmit={onSearchSubmit} className="flex flex-col gap-3 md:flex-row md:items-end">
          <div className="flex-1">
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Search</label>
            <input
              className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3 py-2.5 text-sm outline-none focus:border-brand-400 focus:ring-4 ring-brand-400/20"
              placeholder="Job title or employer"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Industry</label>
            <select
              className="mt-1 w-full md:w-52 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-400 focus:ring-4 ring-brand-400/20"
              value={industryId}
              onChange={(e) => setFilter("industry", e.target.value)}
            >
              <option value="">All industries</option>
              {industries.map((i) => (
                <option key={i.id} value={i.id}>
                  {i.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-wide text-slate-500">Employment</label>
            <select
              className="mt-1 w-full md:w-44 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-brand-400 focus:ring-4 ring-brand-400/20"
              value={empId}
              onChange={(e) => setFilter("emp", e.target.value)}
            >
              <option value="">All types</option>
              {empTypes.map((i) => (
                <option key={i.id} value={i.id}>
                  {i.name}
                </option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            className="rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-700"
          >
            Search
          </button>
        </form>
      </div>

      <div className="mt-8">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="h-10 w-10 animate-spin rounded-full border-2 border-brand-200 border-t-brand-600" />
          </div>
        ) : cards.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-slate-200 bg-white py-16 text-center text-slate-500">
            No jobs match your filters yet.
          </p>
        ) : (
          <ul className="grid gap-4 md:grid-cols-2">
            {cards.map((job, idx) => (
              <motion.li
                key={job.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.04 }}
              >
                <Link
                  to={`/jobs/${job.id}`}
                  className="group block h-full rounded-2xl border border-slate-100 bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-soft"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-brand-700">{job.industry}</p>
                      <h2 className="mt-1 font-display text-lg font-semibold text-ink-900 group-hover:text-brand-800">
                        {job.job_title}
                      </h2>
                      <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-600">
                        <Briefcase className="h-4 w-4 shrink-0 opacity-70" aria-hidden />
                        {job.employer_name}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-800">
                      {job.employment_type}
                    </span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-3 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1 rounded-lg bg-slate-50 px-2 py-1">
                      <MapPin className="h-3.5 w-3.5" aria-hidden />
                      {job.location}
                    </span>
                    {job.salary_range ? (
                      <span className="rounded-lg bg-emerald-50 px-2 py-1 font-medium text-emerald-800">{job.salary_range}</span>
                    ) : null}
                    <span className="rounded-lg bg-slate-100 px-2 py-1">{job.vacancies} vacancy{job.vacancies === 1 ? "" : "ies"}</span>
                  </div>
                </Link>
              </motion.li>
            ))}
          </ul>
        )}
      </div>

      {data && data.total_pages > 1 ? (
        <div className="mt-8 flex items-center justify-center gap-2">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => goPage(page - 1)}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
            Prev
          </button>
          <span className="text-sm text-slate-600">
            Page {page} of {data.total_pages}
          </span>
          <button
            type="button"
            disabled={page >= data.total_pages}
            onClick={() => goPage(page + 1)}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium disabled:opacity-40"
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
