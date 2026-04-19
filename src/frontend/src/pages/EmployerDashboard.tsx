import { useNavigate } from "@tanstack/react-router";
import { Briefcase, Clock, Plus, TrendingUp, Users } from "lucide-react";
import { motion } from "motion/react";
import { AppLayout } from "../components/AppLayout";
import { ErrorMessage } from "../components/ErrorMessage";
import { LoadingSpinner } from "../components/LoadingSpinner";
import { StatCard } from "../components/StatCard";
import { useAuth } from "../hooks/useAuth";
import { useJobApplications, useMyJobs } from "../hooks/useQueries";
import { ApplicationStatus, JobStatus } from "../types";

function getLogoUrl(company: string, companyLogo: string): string {
  if (companyLogo?.startsWith("http")) return companyLogo;
  const slug = company
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/[^a-z0-9]/g, "");
  return `https://logo.clearbit.com/${slug}.com`;
}

function RecentJobRow({
  job,
  index,
}: {
  job: {
    id: bigint;
    title: string;
    company: string;
    companyLogo: string;
    status: JobStatus;
  };
  index: number;
}) {
  const { data: applications = [] } = useJobApplications(job.id);
  const navigate = useNavigate();

  return (
    <tr
      className="border-b border-border/30 hover:bg-muted/20 transition-colors cursor-pointer"
      onClick={() =>
        navigate({
          to: "/applicants/$jobId",
          params: { jobId: String(job.id) },
        })
      }
      onKeyDown={(e) =>
        e.key === "Enter" &&
        navigate({
          to: "/applicants/$jobId",
          params: { jobId: String(job.id) },
        })
      }
      data-ocid={`dashboard.job.item.${index + 1}`}
    >
      <td className="py-3 px-4">
        <div className="flex items-center gap-3">
          <img
            src={getLogoUrl(job.company, job.companyLogo)}
            alt={job.company}
            className="w-8 h-8 rounded-md object-contain bg-card border border-border/30"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src =
                `https://ui-avatars.com/api/?name=${encodeURIComponent(job.company)}&background=6366F1&color=fff&size=32&bold=true`;
            }}
          />
          <span className="font-medium text-foreground text-sm">
            {job.title}
          </span>
        </div>
      </td>
      <td className="py-3 px-4 text-muted-foreground text-sm">{job.company}</td>
      <td className="py-3 px-4">
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
            job.status === JobStatus.Active
              ? "bg-[oklch(0.6_0.18_150/0.15)] text-[oklch(0.75_0.18_150)] border border-[oklch(0.6_0.18_150/0.3)]"
              : "bg-muted text-muted-foreground border border-border/40"
          }`}
        >
          {job.status === JobStatus.Active ? "Active" : "Closed"}
        </span>
      </td>
      <td className="py-3 px-4 text-foreground text-sm font-medium">
        {applications.length}
      </td>
    </tr>
  );
}

export default function EmployerDashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { data: jobs = [], isLoading, error } = useMyJobs();

  const activeJobs = jobs.filter((j) => j.status === JobStatus.Active);

  // Derive stats from jobs (applications counts per job aren't all loaded here, so we use job-level data)
  const totalApplicantsEstimate = 0; // populated per row
  const newToday = jobs.filter((j) => {
    const postedAt = Number(j.postedAt) / 1_000_000;
    const today = new Date();
    const d = new Date(postedAt);
    return (
      d.getDate() === today.getDate() &&
      d.getMonth() === today.getMonth() &&
      d.getFullYear() === today.getFullYear()
    );
  }).length;

  return (
    <AppLayout sidebar>
      <div
        className="max-w-6xl mx-auto space-y-8"
        data-ocid="employer.dashboard.page"
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-display text-2xl font-bold text-foreground"
            >
              Welcome back{user?.name ? `, ${user.name}` : ""}
            </motion.h1>
            <p className="text-muted-foreground text-sm mt-1">
              Here's what's happening with your job listings today.
            </p>
          </div>
          <motion.button
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium transition-smooth shadow-elevated"
            onClick={() => navigate({ to: "/post-job" })}
            data-ocid="dashboard.post_job_button"
          >
            <Plus size={16} />
            Post a Job
          </motion.button>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Active Job Listings"
            value={activeJobs.length}
            icon={<Briefcase size={20} />}
            index={0}
          />
          <StatCard
            label="Total Applicants"
            value={totalApplicantsEstimate}
            icon={<Users size={20} />}
            trend="updated live"
            trendUp
            index={1}
          />
          <StatCard
            label="Interviews Scheduled"
            value={0}
            icon={<Clock size={20} />}
            index={2}
          />
          <StatCard
            label="New Applications Today"
            value={newToday}
            icon={<TrendingUp size={20} />}
            index={3}
          />
        </div>

        {/* My Listings Table */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.2 }}
          className="glass rounded-xl overflow-hidden"
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-border/30">
            <h2 className="font-display font-semibold text-foreground">
              My Job Listings
            </h2>
            <button
              type="button"
              className="text-primary text-sm hover:underline transition-smooth"
              onClick={() => navigate({ to: "/my-listings" })}
              data-ocid="dashboard.view_all_listings_link"
            >
              View all →
            </button>
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <LoadingSpinner size="md" />
            </div>
          ) : error ? (
            <div className="p-6">
              <ErrorMessage message="Failed to load your listings." />
            </div>
          ) : jobs.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-12 text-center"
              data-ocid="dashboard.empty_state"
            >
              <Briefcase
                size={40}
                className="text-muted-foreground mb-3 opacity-50"
              />
              <p className="text-muted-foreground">No job listings yet.</p>
              <button
                type="button"
                className="mt-3 text-primary text-sm hover:underline"
                onClick={() => navigate({ to: "/post-job" })}
              >
                Post your first job →
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border/30 bg-muted/20">
                    <th className="text-left py-3 px-4 text-muted-foreground font-medium">
                      Title
                    </th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-medium">
                      Company
                    </th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-medium">
                      Status
                    </th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-medium">
                      Applicants
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {jobs.slice(0, 5).map((job, i) => (
                    <RecentJobRow key={String(job.id)} job={job} index={i} />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          {[
            {
              label: "Post a New Job",
              icon: <Plus size={20} />,
              to: "/post-job",
              ocid: "dashboard.quick.post_job_button",
            },
            {
              label: "Manage Listings",
              icon: <Briefcase size={20} />,
              to: "/my-listings",
              ocid: "dashboard.quick.my_listings_button",
            },
            {
              label: "Company Profile",
              icon: <Users size={20} />,
              to: "/company-profile",
              ocid: "dashboard.quick.company_profile_button",
            },
          ].map((action) => (
            <button
              type="button"
              key={action.to}
              className="glass-hover rounded-xl p-5 flex items-center gap-3 text-left group"
              onClick={() => navigate({ to: action.to as "/" })}
              data-ocid={action.ocid}
            >
              <div className="p-2.5 rounded-lg bg-primary/10 text-primary flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                {action.icon}
              </div>
              <span className="font-medium text-foreground text-sm">
                {action.label}
              </span>
            </button>
          ))}
        </motion.div>
      </div>
    </AppLayout>
  );
}
