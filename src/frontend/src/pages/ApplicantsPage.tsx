import { useNavigate, useParams } from "@tanstack/react-router";
import { ArrowLeft, ChevronDown, Users } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { AppLayout } from "../components/AppLayout";
import { ErrorMessage } from "../components/ErrorMessage";
import { LoadingSpinner } from "../components/LoadingSpinner";
import {
  useJob,
  useJobApplications,
  useUpdateApplication,
} from "../hooks/useQueries";
import type { ApplicationPublic } from "../types";
import { ApplicationStatus } from "../types";

const STATUS_FLOW: ApplicationStatus[] = [
  ApplicationStatus.Applied,
  ApplicationStatus.Reviewed,
  ApplicationStatus.Interviewed,
  ApplicationStatus.Offered,
  ApplicationStatus.Hired,
];

const STATUS_COLORS: Record<ApplicationStatus, string> = {
  [ApplicationStatus.Applied]: "bg-primary/15 text-primary border-primary/30",
  [ApplicationStatus.Reviewed]:
    "bg-[oklch(0.65_0.22_40/0.15)] text-[oklch(0.75_0.22_40)] border-[oklch(0.65_0.22_40/0.3)]",
  [ApplicationStatus.Interviewed]:
    "bg-[oklch(0.65_0.25_300/0.15)] text-[oklch(0.75_0.25_300)] border-[oklch(0.65_0.25_300/0.3)]",
  [ApplicationStatus.Offered]:
    "bg-[oklch(0.6_0.18_150/0.15)] text-[oklch(0.75_0.18_150)] border-[oklch(0.6_0.18_150/0.3)]",
  [ApplicationStatus.Hired]:
    "bg-[oklch(0.6_0.18_150/0.25)] text-[oklch(0.8_0.18_150)] border-[oklch(0.6_0.18_150/0.4)]",
  [ApplicationStatus.Rejected]:
    "bg-destructive/10 text-destructive border-destructive/30",
};

const ALL_STATUSES = [
  ApplicationStatus.Applied,
  ApplicationStatus.Reviewed,
  ApplicationStatus.Interviewed,
  ApplicationStatus.Offered,
  ApplicationStatus.Hired,
  ApplicationStatus.Rejected,
];

function formatDate(ts: bigint): string {
  const d = new Date(Number(ts) / 1_000_000);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function getInitials(id: string): string {
  const hex = id.slice(-4);
  return hex.slice(0, 2).toUpperCase();
}

function ApplicantRow({
  app,
  index,
  onStatusChange,
}: {
  app: ApplicationPublic;
  index: number;
  onStatusChange: (id: bigint, status: ApplicationStatus) => void;
}) {
  const [open, setOpen] = useState(false);
  const seekerInitials = getInitials(app.seekerId.toString());
  const bgColor =
    index % 2 === 0 ? "oklch(0.6_0.25_300)" : "oklch(0.6_0.18_150)";

  return (
    <motion.tr
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: index * 0.05 }}
      className="border-b border-border/30 hover:bg-muted/20 transition-colors"
      data-ocid={`applicants.item.${index + 1}`}
    >
      <td className="py-4 px-4">
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
            style={{ background: bgColor }}
          >
            {seekerInitials}
          </div>
          <div className="min-w-0">
            <p className="font-medium text-foreground text-sm">
              Applicant #{index + 1}
            </p>
            <p className="text-muted-foreground text-xs font-mono truncate max-w-[140px]">
              {app.seekerId.toString().slice(0, 20)}...
            </p>
          </div>
        </div>
      </td>
      <td className="py-4 px-4 text-muted-foreground text-xs">
        {formatDate(app.appliedAt)}
      </td>
      <td className="py-4 px-4 text-muted-foreground text-xs">
        {formatDate(app.updatedAt)}
      </td>
      <td className="py-4 px-4">
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${STATUS_COLORS[app.status]}`}
        >
          {app.status}
        </span>
      </td>
      <td className="py-4 px-4">
        <div className="relative">
          <button
            type="button"
            className="flex items-center gap-1.5 bg-muted/40 hover:bg-muted/70 border border-border/40 rounded-lg px-3 py-1.5 text-xs font-medium text-foreground transition-smooth"
            onClick={() => setOpen((p) => !p)}
            data-ocid={`applicants.status_select.${index + 1}`}
          >
            Update Status <ChevronDown size={12} />
          </button>
          {open && (
            <div className="absolute right-0 top-full mt-1 z-30 bg-popover border border-border rounded-xl shadow-elevated min-w-[160px] py-1 overflow-hidden">
              {ALL_STATUSES.map((s) => (
                <button
                  type="button"
                  key={s}
                  className={`w-full text-left px-4 py-2 text-xs hover:bg-muted/40 transition-colors ${app.status === s ? "text-primary font-semibold" : "text-foreground"}`}
                  onClick={() => {
                    onStatusChange(app.id, s);
                    setOpen(false);
                  }}
                  data-ocid={`applicants.status.${s.toLowerCase()}.${index + 1}`}
                >
                  {s}
                  {app.status === s && " ✓"}
                </button>
              ))}
            </div>
          )}
        </div>
      </td>
    </motion.tr>
  );
}

export default function ApplicantsPage() {
  const navigate = useNavigate();
  const { jobId } = useParams({ from: "/applicants/$jobId" });
  const jobIdBigInt = BigInt(jobId);

  const { data: job, isLoading: loadingJob } = useJob(jobIdBigInt);
  const {
    data: applications = [],
    isLoading,
    error,
  } = useJobApplications(jobIdBigInt);
  const updateApp = useUpdateApplication();

  const [filterStatus, setFilterStatus] = useState<ApplicationStatus | "all">(
    "all",
  );

  async function handleStatusChange(id: bigint, status: ApplicationStatus) {
    try {
      await updateApp.mutateAsync({ id, req: { status } });
      toast.success(`Status updated to ${status}`);
    } catch {
      toast.error("Failed to update status.");
    }
  }

  const filtered =
    filterStatus === "all"
      ? applications
      : applications.filter((a) => a.status === filterStatus);

  // Pipeline counts
  const counts = ALL_STATUSES.reduce<Record<string, number>>((acc, s) => {
    acc[s] = applications.filter((a) => a.status === s).length;
    return acc;
  }, {});

  return (
    <AppLayout sidebar>
      <div className="max-w-6xl mx-auto" data-ocid="applicants.page">
        {/* Back nav */}
        <button
          type="button"
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm mb-6 transition-smooth"
          onClick={() => navigate({ to: "/my-listings" })}
          data-ocid="applicants.back_button"
        >
          <ArrowLeft size={16} />
          Back to Listings
        </button>

        {/* Job header */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-xl p-6 mb-6 flex items-center gap-5"
        >
          {loadingJob ? (
            <LoadingSpinner size="md" />
          ) : job ? (
            <>
              <img
                src={
                  job.companyLogo?.startsWith("http")
                    ? job.companyLogo
                    : `https://logo.clearbit.com/${job.company.toLowerCase().replace(/\s+/g, "")}.com`
                }
                alt={job.company}
                className="w-14 h-14 rounded-xl object-contain bg-card border border-border/30 flex-shrink-0"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src =
                    `https://ui-avatars.com/api/?name=${encodeURIComponent(job.company)}&background=6366F1&color=fff&size=56&bold=true`;
                }}
              />
              <div>
                <h1 className="font-display text-xl font-bold text-foreground">
                  {job.title}
                </h1>
                <p className="text-muted-foreground text-sm">
                  {job.company} · {job.location}
                </p>
              </div>
              <div className="ml-auto text-right">
                <p className="font-display text-2xl font-bold text-foreground">
                  {applications.length}
                </p>
                <p className="text-muted-foreground text-xs">
                  Total Applicants
                </p>
              </div>
            </>
          ) : (
            <p className="text-muted-foreground">Job not found</p>
          )}
        </motion.div>

        {/* Pipeline overview */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mb-6">
          {STATUS_FLOW.map((s, i) => (
            <motion.div
              key={s}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.06 }}
              className={`glass rounded-lg p-3 text-center cursor-pointer transition-smooth border ${filterStatus === s ? "border-primary/50 bg-primary/10" : "border-transparent"}`}
              onClick={() => setFilterStatus(filterStatus === s ? "all" : s)}
              data-ocid={`applicants.pipeline.${s.toLowerCase()}_tab`}
            >
              <p className="font-display text-lg font-bold text-foreground">
                {counts[s] || 0}
              </p>
              <p className="text-muted-foreground text-xs">{s}</p>
            </motion.div>
          ))}
        </div>

        {/* Filter row */}
        <div className="flex items-center gap-2 mb-5 flex-wrap">
          <span className="text-muted-foreground text-xs">Filter:</span>
          <button
            type="button"
            className={`px-3 py-1 rounded-lg text-xs font-medium transition-smooth ${filterStatus === "all" ? "bg-primary/15 text-primary" : "bg-muted/40 text-muted-foreground hover:text-foreground"}`}
            onClick={() => setFilterStatus("all")}
            data-ocid="applicants.filter.all_tab"
          >
            All ({applications.length})
          </button>
          {ALL_STATUSES.map((s) => (
            <button
              type="button"
              key={s}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-smooth ${filterStatus === s ? "bg-primary/15 text-primary" : "bg-muted/40 text-muted-foreground hover:text-foreground"}`}
              onClick={() => setFilterStatus(s)}
              data-ocid={`applicants.filter.${s.toLowerCase()}_tab`}
            >
              {s} ({counts[s] || 0})
            </button>
          ))}
        </div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass rounded-xl overflow-hidden"
        >
          {isLoading ? (
            <div className="flex items-center justify-center py-16">
              <LoadingSpinner size="md" />
            </div>
          ) : error ? (
            <div className="p-6">
              <ErrorMessage message="Failed to load applicants." />
            </div>
          ) : filtered.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-16 text-center"
              data-ocid="applicants.empty_state"
            >
              <Users
                size={44}
                className="text-muted-foreground mb-4 opacity-40"
              />
              <p className="text-foreground font-medium mb-1">
                No applicants found
              </p>
              <p className="text-muted-foreground text-sm">
                {filterStatus === "all"
                  ? "No one has applied to this job yet."
                  : `No applicants with status "${filterStatus}".`}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border/30 bg-muted/20">
                    <th className="text-left py-3 px-4 text-muted-foreground font-medium">
                      Applicant
                    </th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-medium">
                      Applied
                    </th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-medium">
                      Updated
                    </th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-medium">
                      Status
                    </th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-medium">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((app, i) => (
                    <ApplicantRow
                      key={String(app.id)}
                      app={app}
                      index={i}
                      onStatusChange={handleStatusChange}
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
