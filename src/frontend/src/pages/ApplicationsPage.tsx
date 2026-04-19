import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, LayoutGrid } from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { AppLayout } from "../components/AppLayout";
import {
  useActiveJobs,
  useMyApplications,
  useUpdateApplication,
} from "../hooks/useQueries";
import {
  type ApplicationPublic,
  ApplicationStatus,
  type JobPublic,
} from "../types";

const COLUMNS: {
  status: ApplicationStatus;
  label: string;
  color: string;
  dot: string;
}[] = [
  {
    status: ApplicationStatus.Applied,
    label: "Applied",
    color: "text-primary",
    dot: "bg-primary",
  },
  {
    status: ApplicationStatus.Reviewed,
    label: "Reviewed",
    color: "text-[oklch(0.75_0.25_300)]",
    dot: "bg-[oklch(0.65_0.25_300)]",
  },
  {
    status: ApplicationStatus.Interviewed,
    label: "Interviewed",
    color: "text-[oklch(0.82_0.15_85)]",
    dot: "bg-[oklch(0.75_0.15_85)]",
  },
  {
    status: ApplicationStatus.Offered,
    label: "Offered",
    color: "text-[oklch(0.75_0.18_150)]",
    dot: "bg-[oklch(0.6_0.18_150)]",
  },
  {
    status: ApplicationStatus.Hired,
    label: "Hired",
    color: "text-[oklch(0.75_0.18_150)]",
    dot: "bg-[oklch(0.5_0.18_150)]",
  },
];

const STATUS_HEADER_BG: Record<ApplicationStatus, string> = {
  [ApplicationStatus.Applied]: "border-primary/30 bg-primary/5",
  [ApplicationStatus.Reviewed]:
    "border-[oklch(0.65_0.25_300/0.3)] bg-[oklch(0.65_0.25_300/0.05)]",
  [ApplicationStatus.Interviewed]:
    "border-[oklch(0.75_0.15_85/0.3)] bg-[oklch(0.75_0.15_85/0.05)]",
  [ApplicationStatus.Offered]:
    "border-[oklch(0.6_0.18_150/0.3)] bg-[oklch(0.6_0.18_150/0.05)]",
  [ApplicationStatus.Hired]:
    "border-[oklch(0.5_0.18_150/0.4)] bg-[oklch(0.5_0.18_150/0.08)]",
  [ApplicationStatus.Rejected]: "border-destructive/30 bg-destructive/5",
};

function getLogoUrl(company: string) {
  const slug = company
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/[^a-z0-9]/g, "");
  return `https://logo.clearbit.com/${slug}.com`;
}

function formatDate(ts: bigint) {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

interface AppCardProps {
  app: ApplicationPublic;
  job: JobPublic | undefined;
  colIndex: number;
  cardIndex: number;
  totalCols: number;
  onMove: (app: ApplicationPublic, direction: "left" | "right") => void;
}

function AppCard({
  app,
  job,
  colIndex,
  cardIndex,
  totalCols,
  onMove,
}: AppCardProps) {
  const navigate = useNavigate();
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.25, delay: cardIndex * 0.06 }}
      className="glass-hover rounded-xl p-4 group"
      data-ocid={`applications.card.${cardIndex + 1}`}
    >
      {/* Company logo + job title */}
      <div className="flex items-start gap-3 mb-3">
        <div className="w-9 h-9 rounded-lg bg-card border border-border/40 flex items-center justify-center overflow-hidden flex-shrink-0">
          <img
            src={job ? getLogoUrl(job.company) : ""}
            alt={job?.company ?? ""}
            className="w-7 h-7 object-contain"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src =
                `https://ui-avatars.com/api/?name=${encodeURIComponent(job?.company ?? "?")}&background=6366F1&color=fff&size=40&bold=true`;
            }}
          />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-foreground text-xs leading-tight truncate">
            {job?.title ?? `Job #${app.jobId.toString()}`}
          </h4>
          <p className="text-muted-foreground text-xs truncate">
            {job?.company ?? "Unknown Company"}
          </p>
        </div>
      </div>

      {/* Date applied */}
      <p className="text-muted-foreground text-xs mb-3">
        Applied {formatDate(app.appliedAt)}
      </p>

      {/* Location */}
      {job?.location && (
        <p className="text-muted-foreground text-xs mb-3 truncate">
          📍 {job.location}
        </p>
      )}

      {/* Move controls */}
      <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border/20">
        <button
          type="button"
          disabled={colIndex === 0}
          onClick={() => onMove(app, "left")}
          className="flex-1 flex items-center justify-center gap-1 py-1 rounded-lg text-xs text-muted-foreground border border-border/30 hover:border-primary/40 hover:text-primary transition-smooth disabled:opacity-30 disabled:cursor-not-allowed"
          aria-label="Move left"
          data-ocid={`applications.move_left.${cardIndex + 1}`}
        >
          <ChevronLeft size={13} /> Prev
        </button>
        <button
          type="button"
          onClick={() =>
            navigate({ to: "/jobs/$id", params: { id: app.jobId.toString() } })
          }
          className="px-2 py-1 rounded-lg text-xs text-muted-foreground border border-border/30 hover:text-foreground transition-smooth"
          aria-label="View job"
        >
          View
        </button>
        <button
          type="button"
          disabled={colIndex >= totalCols - 1}
          onClick={() => onMove(app, "right")}
          className="flex-1 flex items-center justify-center gap-1 py-1 rounded-lg text-xs text-muted-foreground border border-border/30 hover:border-primary/40 hover:text-primary transition-smooth disabled:opacity-30 disabled:cursor-not-allowed"
          aria-label="Move right"
          data-ocid={`applications.move_right.${cardIndex + 1}`}
        >
          Next <ChevronRight size={13} />
        </button>
      </div>
    </motion.div>
  );
}

export default function ApplicationsPage() {
  const { data: applications = [], isLoading } = useMyApplications();
  const { data: activeJobs = [] } = useActiveJobs();
  const updateMutation = useUpdateApplication();
  const [filter, setFilter] = useState<ApplicationStatus | "all">("all");

  const jobMap = useMemo(() => {
    const m = new Map<string, JobPublic>();
    for (const j of activeJobs) m.set(j.id.toString(), j);
    return m;
  }, [activeJobs]);

  const grouped = useMemo(() => {
    const g: Record<ApplicationStatus, ApplicationPublic[]> = {
      [ApplicationStatus.Applied]: [],
      [ApplicationStatus.Reviewed]: [],
      [ApplicationStatus.Interviewed]: [],
      [ApplicationStatus.Offered]: [],
      [ApplicationStatus.Hired]: [],
      [ApplicationStatus.Rejected]: [],
    };
    for (const app of applications) {
      if (app.status in g) g[app.status].push(app);
    }
    return g;
  }, [applications]);

  async function handleMove(
    app: ApplicationPublic,
    direction: "left" | "right",
  ) {
    const currentIdx = COLUMNS.findIndex((c) => c.status === app.status);
    if (currentIdx === -1) return;
    const nextIdx = direction === "right" ? currentIdx + 1 : currentIdx - 1;
    if (nextIdx < 0 || nextIdx >= COLUMNS.length) return;
    const newStatus = COLUMNS[nextIdx].status;
    try {
      await updateMutation.mutateAsync({
        id: app.id,
        req: { status: newStatus },
      });
      toast.success(`Moved to ${COLUMNS[nextIdx].label}`);
    } catch {
      toast.error("Could not update application status.");
    }
  }

  const displayColumns =
    filter === "all" ? COLUMNS : COLUMNS.filter((c) => c.status === filter);

  return (
    <AppLayout sidebar={true}>
      <div className="max-w-full space-y-6" data-ocid="applications.page">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground flex items-center gap-2">
              <LayoutGrid size={22} className="text-primary" />
              Application Tracker
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              {applications.length} total applications · Kanban view
            </p>
          </div>

          {/* Filter tabs */}
          <div className="flex items-center gap-1 p-1 glass rounded-xl flex-wrap">
            <button
              type="button"
              onClick={() => setFilter("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-smooth ${
                filter === "all"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              data-ocid="applications.filter.all"
            >
              All
            </button>
            {COLUMNS.map((col) => (
              <button
                key={col.status}
                type="button"
                onClick={() => setFilter(col.status)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-smooth flex items-center gap-1.5 ${
                  filter === col.status
                    ? "bg-card text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                data-ocid={`applications.filter.${col.label.toLowerCase()}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${col.dot}`} />
                {col.label}
                <span className="text-muted-foreground">
                  ({grouped[col.status].length})
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Kanban Board */}
        {isLoading ? (
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            {COLUMNS.map((col) => (
              <div key={col.status} className="glass rounded-xl p-4 space-y-3">
                <Skeleton className="h-5 w-20" />
                {[1, 2].map((i) => (
                  <div key={i} className="glass rounded-xl p-4">
                    <Skeleton className="h-4 w-full mb-2" />
                    <Skeleton className="h-3 w-2/3" />
                  </div>
                ))}
              </div>
            ))}
          </div>
        ) : (
          <div
            className={`grid gap-4 ${displayColumns.length === 1 ? "grid-cols-1 max-w-sm" : "grid-cols-2 lg:grid-cols-5"}`}
          >
            {displayColumns.map((col, colIndex) => {
              const cards = grouped[col.status];
              return (
                <div key={col.status} className="flex flex-col gap-3 min-w-0">
                  {/* Column header */}
                  <div
                    className={`flex items-center justify-between px-3 py-2 rounded-xl border ${STATUS_HEADER_BG[col.status]}`}
                  >
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${col.dot}`} />
                      <span
                        className={`font-display font-semibold text-xs ${col.color}`}
                      >
                        {col.label}
                      </span>
                    </div>
                    <Badge
                      variant="outline"
                      className="text-xs px-1.5 py-0 border-border/40 text-muted-foreground"
                    >
                      {cards.length}
                    </Badge>
                  </div>

                  {/* Cards */}
                  <div className="flex flex-col gap-3 min-h-[200px]">
                    {cards.length === 0 ? (
                      <div
                        className="glass rounded-xl p-4 text-center border border-dashed border-border/30"
                        data-ocid={`applications.${col.label.toLowerCase()}.empty_state`}
                      >
                        <p className="text-muted-foreground text-xs">
                          No applications
                        </p>
                      </div>
                    ) : (
                      cards.map((app, cardIndex) => (
                        <AppCard
                          key={app.id.toString()}
                          app={app}
                          job={jobMap.get(app.jobId.toString())}
                          colIndex={colIndex}
                          cardIndex={cardIndex}
                          totalCols={COLUMNS.length}
                          onMove={handleMove}
                        />
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Empty state for all */}
        {!isLoading && applications.length === 0 && (
          <div
            className="glass rounded-2xl p-12 text-center"
            data-ocid="applications.empty_state"
          >
            <LayoutGrid
              size={48}
              className="text-muted-foreground mx-auto mb-4"
            />
            <h3 className="font-display text-xl font-bold text-foreground mb-2">
              No applications yet
            </h3>
            <p className="text-muted-foreground text-sm mb-6 max-w-sm mx-auto">
              When you apply for jobs, they'll appear here on your kanban board.
              Start your search to find the perfect role.
            </p>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
