import { motion } from "framer-motion";
import { ArrowLeft, Mail, MapPin, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../api/client";
import type { JobDetail } from "../api/types";

export function JobDetailPage() {
  const { id } = useParams();
  const [job, setJob] = useState<JobDetail | null>(undefined);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      if (!id) return;
      try {
        const { data } = await api.get<JobDetail>(`/jobs/${id}`);
        if (!cancelled) setJob(data);
      } catch {
        if (!cancelled) setJob(null);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (job === undefined) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-brand-200 border-t-brand-600" />
      </div>
    );
  }

  if (!job) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <p className="text-slate-600">This listing could not be found.</p>
        <Link to="/jobs" className="mt-4 inline-block text-sm font-semibold text-brand-700 hover:underline">
          ← Back to jobs
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <Link
        to="/jobs"
        className="inline-flex items-center gap-1 text-sm font-medium text-brand-700 hover:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        All listings
      </Link>

      <motion.article
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-6 rounded-2xl border border-slate-100 bg-white p-6 shadow-card md:p-8"
      >
        <p className="text-xs font-bold uppercase tracking-wide text-brand-700">{job.industry}</p>
        <h1 className="mt-2 font-display text-2xl font-bold text-ink-900 md:text-3xl">{job.job_title}</h1>
        <p className="mt-2 text-lg text-slate-700">{job.employer_name}</p>
        <div className="mt-4 flex flex-wrap gap-2 text-sm">
          <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">{job.employment_type}</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-slate-700">
            <MapPin className="h-4 w-4" aria-hidden />
            {job.location}
          </span>
          {job.salary_range ? (
            <span className="rounded-full bg-emerald-50 px-3 py-1 font-medium text-emerald-800">{job.salary_range}</span>
          ) : null}
          <span className="rounded-full bg-brand-50 px-3 py-1 font-medium text-brand-900">
            {job.vacancies} opening{job.vacancies === 1 ? "" : "s"}
          </span>
        </div>

        <div className="mt-8 rounded-xl border border-amber-100 bg-amber-50/80 p-4 text-sm text-amber-950 leading-relaxed">
          <strong>Apply outside TrabaHub.</strong> This platform does not submit applications for you. Use the
          instructions and contact details below to reach the employer directly.
        </div>

        <section className="mt-8">
          <h2 className="font-display text-lg font-semibold text-ink-900">Role overview</h2>
          <p className="mt-2 whitespace-pre-wrap text-slate-700 leading-relaxed">{job.job_description}</p>
        </section>
        <section className="mt-8">
          <h2 className="font-display text-lg font-semibold text-ink-900">Qualifications</h2>
          <p className="mt-2 whitespace-pre-wrap text-slate-700 leading-relaxed">{job.qualifications}</p>
        </section>
        <section className="mt-8">
          <h2 className="font-display text-lg font-semibold text-ink-900">Requirements</h2>
          <p className="mt-2 whitespace-pre-wrap text-slate-700 leading-relaxed">{job.requirements}</p>
        </section>
        <section className="mt-8">
          <h2 className="font-display text-lg font-semibold text-ink-900">How to apply</h2>
          <p className="mt-2 whitespace-pre-wrap text-slate-700 leading-relaxed">{job.application_instructions}</p>
        </section>

        <section className="mt-8 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 p-6 text-slate-100">
          <h2 className="font-display text-lg font-semibold text-white">Employer contact</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {job.contact_email ? (
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-brand-300" aria-hidden />
                <a href={`mailto:${job.contact_email}`} className="underline decoration-brand-400/60 hover:text-white">
                  {job.contact_email}
                </a>
              </li>
            ) : null}
            {job.contact_phone ? (
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-brand-300" aria-hidden />
                <a href={`tel:${job.contact_phone}`} className="hover:text-white">
                  {job.contact_phone}
                </a>
              </li>
            ) : null}
            {job.contact_location ? (
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden />
                <span className="whitespace-pre-wrap">{job.contact_location}</span>
              </li>
            ) : null}
            {!job.contact_email && !job.contact_phone && !job.contact_location ? (
              <li className="text-slate-400">No direct contacts on file—follow the application instructions above.</li>
            ) : null}
          </ul>
        </section>
      </motion.article>
    </div>
  );
}
