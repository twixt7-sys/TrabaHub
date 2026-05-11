import { motion } from "framer-motion";
import { Megaphone, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { PageContainer } from "../components/PageContainer";
import { useAuth } from "../context/AuthContext";

export function HomePage() {
  const { profile } = useAuth();
  const first = profile?.full_name?.split(" ")[0] ?? "there";

  return (
    <PageContainer className="py-12 md:py-16">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="max-w-xl">
        <p className="text-sm font-medium uppercase tracking-wide text-brand-700">Welcome back</p>
        <h1 className="mt-2 font-display text-3xl font-bold text-ink-900 md:text-4xl">Hello, {first}</h1>
        <p className="mt-4 leading-relaxed text-slate-600">
          Explore open roles from partner employers or stay current with PESO programs and advisories.
        </p>
      </motion.div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        <motion.div whileHover={{ y: -3 }} transition={{ type: "spring", stiffness: 400, damping: 25 }}>
          <Link
            to="/jobs"
            className="th-tile group flex h-full flex-col p-6 hover:-translate-y-0.5 hover:border-brand-200/60 hover:shadow-lift"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100/80">
              <Search className="h-6 w-6" aria-hidden />
            </div>
            <h2 className="font-display text-xl font-semibold text-ink-900 group-hover:text-brand-800">Browse jobs</h2>
            <p className="mt-2 flex-1 text-sm text-slate-600">
              Search and filter listings, then open a job to see how to apply and who to contact.
            </p>
            <span className="mt-4 text-sm font-semibold text-brand-700">Go to listings →</span>
          </Link>
        </motion.div>
        <motion.div whileHover={{ y: -3 }} transition={{ type: "spring", stiffness: 400, damping: 25 }}>
          <Link
            to="/announcements"
            className="th-tile group flex h-full flex-col p-6 hover:-translate-y-0.5 hover:border-sky-200/60 hover:shadow-lift"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-sky-700 ring-1 ring-sky-100/80">
              <Megaphone className="h-6 w-6" aria-hidden />
            </div>
            <h2 className="font-display text-xl font-semibold text-ink-900 group-hover:text-sky-800">Announcements</h2>
            <p className="mt-2 flex-1 text-sm text-slate-600">
              Job fairs, special recruitment activities, PESO initiatives, and labor advisories.
            </p>
            <span className="mt-4 text-sm font-semibold text-sky-700">View bulletin →</span>
          </Link>
        </motion.div>
      </div>
    </PageContainer>
  );
}
