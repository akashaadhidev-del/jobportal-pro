import { useNavigate } from "@tanstack/react-router";
import { Briefcase, Edit2, Eye, Plus, X } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { AppLayout } from "../components/AppLayout";
import { ErrorMessage } from "../components/ErrorMessage";
import { LoadingSpinner } from "../components/LoadingSpinner";
import {
  useCloseJob,
  useJobApplications,
  useMyJobs,
} from "../hooks/useQueries";
import type { JobPublic } from "../types";
import { JobStatus, JobType } from "../types";

const JOB_TYPE_LABELS: Record<JobType, string> = {
  [JobType.FullTime]: "Full Time",
  [JobType.PartTime]: "Part Time",
  [JobType.Remote]: "Remote",
};

function getLogoUrl(company: string, companyLogo: string): string {
  if (companyLogo?.startsWith("http")) return companyLogo;
  const slug = company
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/[^a-z0-9]/g, "");
  return `https://logo.clearbit.com/${slug}.com`;
}

function formatDate(ts: bigint): string {
  const d = new Date(Number(ts) / 1_000_000);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function ApplicantCount({ jobId }: { jobId: bigint }) {
  const { data = [], isLoading } = useJobApplications(jobId);
  if (isLoading) return <span className="text-muted-foreground">–</span>;
  return <span className="font-medium text-foreground">{data.length}</span>;
}

function ListingRow({
  job,
  index,
  onClose,
}: {
  job: JobPublic;
  index: number;
  onClose: (id: bigint) => void;
}) {
  const navigate = useNavigate();

  return (
    <motion.tr
      initial={{ opacity: 0, x: -12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25, delay: index * 0.06 }}
      className="border-b border-border/30 hover:bg-muted/20 transition-colors group"
      data-ocid={`listings.job.item.${index + 1}`}
    >
      <td className="py-4 px-4">
        <div className="flex items-center gap-3">
          <img
            src={getLogoUrl(job.company, job.companyLogo)}
            alt={job.company}
            className="w-9 h-9 rounded-lg object-contain bg-card border border-border/30 flex-shrink-0"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src =
                `https://ui-avatars.com/api/?name=${encodeURIComponent(job.company)}&background=6366F1&color=fff&size=36&bold=true`;
            }}
          />
          <div className="min-w-0">
            <p className="font-medium text-foreground text-sm truncate max-w-[220px]">
              {job.title}
            </p>
            <p className="text-muted-foreground text-xs">
              {JOB_TYPE_LABELS[job.jobType]}
            </p>
          </div>
        </div>
      </td>
      <td className="py-4 px-4 text-muted-foreground text-sm truncate max-w-[160px]">
        {job.company}
      </td>
      <td className="py-4 px-4">
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${
            job.status === JobStatus.Active
              ? "bg-[oklch(0.6_0.18_150/0.15)] text-[oklch(0.75_0.18_150)] border-[oklch(0.6_0.18_150/0.3)]"
              : "bg-muted text-muted-foreground border-border/40"
          }`}
        >
          {job.status === JobStatus.Active ? "Active" : "Closed"}
        </span>
      </td>
      <td className="py-4 px-4">
        <ApplicantCount jobId={job.id} />
      </td>
      <td className="py-4 px-4 text-muted-foreground text-xs">
        {formatDate(job.postedAt)}
      </td>
      <td className="py-4 px-4">
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            type="button"
            className="p-1.5 rounded-md hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors"
            title="View applicants"
            onClick={() =>
              navigate({
                to: "/applicants/$jobId",
                params: { jobId: String(job.id) },
              })
            }
            data-ocid={`listings.view_applicants_button.${index + 1}`}
          >
            <Eye size={15} />
          </button>
          <button
            type="button"
            className="p-1.5 rounded-md hover:bg-primary/10 text-muted-foreground hover:text-primary transition-colors"
            title="Edit job"
            onClick={() => navigate({ to: "/post-job" })}
            data-ocid={`listings.edit_button.${index + 1}`}
          >
            <Edit2 size={15} />
          </button>
          {job.status === JobStatus.Active && (
            <button
              type="button"
              className="p-1.5 rounded-md hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
              title="Close job"
              onClick={() => onClose(job.id)}
              data-ocid={`listings.close_button.${index + 1}`}
            >
              <X size={15} />
            </button>
          )}
        </div>
      </td>
    </motion.tr>
  );
}

export default function MyListingsPage() {
  const navigate = useNavigate();
  const { data: jobs = [], isLoading, error } = useMyJobs();
  const closeJob = useCloseJob();
  const [filter, setFilter] = useState<"all" | "active" | "closed">("all");

  async function handleClose(id: bigint) {
    try {
      await closeJob.mutateAsync(id);
      toast.success("Job closed successfully.");
    } catch {
      toast.error("Failed to close job.");
    }
  }

  const filtered = jobs.filter((j) => {
    if (filter === "active") return j.status === JobStatus.Active;
    if (filter === "closed") return j.status === JobStatus.Closed;
    return true;
  });

  return (
    <AppLayout sidebar>
      <div className="max-w-6xl mx-auto" data-ocid="my-listings.page">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">
              My Listings
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              Manage your job postings and track applicants
            </p>
          </div>
          <button
            type="button"
            className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium transition-smooth shadow-elevated hover:opacity-90"
            onClick={() => navigate({ to: "/post-job" })}
            data-ocid="listings.post_job_button"
          >
            <Plus size={16} />
            Post a Job
          </button>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1 mb-5 bg-muted/30 rounded-lg p-1 w-fit">
          {(["all", "active", "closed"] as const).map((f) => (
            <button
              type="button"
              key={f}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-smooth capitalize ${
                filter === f
                  ? "bg-card text-foreground shadow-subtle"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              onClick={() => setFilter(f)}
              data-ocid={`listings.filter.${f}_tab`}
            >
              {f === "all"
                ? `All (${jobs.length})`
                : f === "active"
                  ? `Active (${jobs.filter((j) => j.status === JobStatus.Active).length})`
                  : `Closed (${jobs.filter((j) => j.status === JobStatus.Closed).length})`}
            </button>
          ))}
        </div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-xl overflow-hidden"
        >
          {isLoading ? (
            <div className="flex items-center justify-center py-16">
              <LoadingSpinner size="md" />
            </div>
          ) : error ? (
            <div className="p-6">
              <ErrorMessage message="Failed to load listings." />
            </div>
          ) : filtered.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-16 text-center"
              data-ocid="listings.empty_state"
            >
              <Briefcase
                size={44}
                className="text-muted-foreground mb-4 opacity-40"
              />
              <p className="text-foreground font-medium mb-1">
                No listings found
              </p>
              <p className="text-muted-foreground text-sm mb-4">
                {filter === "all"
                  ? "You haven't posted any jobs yet."
                  : `No ${filter} listings.`}
              </p>
              {filter === "all" && (
                <button
                  type="button"
                  className="text-primary text-sm hover:underline"
                  onClick={() => navigate({ to: "/post-job" })}
                >
                  Post your first job →
                </button>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border/30 bg-muted/20">
                    <th className="text-left py-3 px-4 text-muted-foreground font-medium">
                      Job Title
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
                    <th className="text-left py-3 px-4 text-muted-foreground font-medium">
                      Posted
                    </th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-medium">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((job, i) => (
                    <ListingRow
                      key={String(job.id)}
                      job={job}
                      index={i}
                      onClose={handleClose}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
      </div>
    </AppLayout>
  );
}
