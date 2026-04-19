import { Skeleton } from "@/components/ui/skeleton";
import { useNavigate } from "@tanstack/react-router";
import { Bookmark, Search, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { useMemo } from "react";
import { toast } from "sonner";
import { AppLayout } from "../components/AppLayout";
import { JobCard } from "../components/JobCard";
import {
  useActiveJobs,
  useApplyForJob,
  useMySavedJobs,
  useUnsaveJob,
} from "../hooks/useQueries";
import type { JobPublic } from "../types";

export default function SavedJobsPage() {
  const navigate = useNavigate();
  const { data: savedJobs = [], isLoading: savedLoading } = useMySavedJobs();
  const { data: activeJobs = [], isLoading: jobsLoading } = useActiveJobs();
  const unsaveMutation = useUnsaveJob();
  const applyMutation = useApplyForJob();

  const savedJobMap = useMemo(() => {
    const m = new Map<string, JobPublic>();
    for (const j of activeJobs) m.set(j.id.toString(), j);
    return m;
  }, [activeJobs]);

  const savedJobsList: JobPublic[] = useMemo(() => {
    return savedJobs
      .map((s) => savedJobMap.get(s.jobId.toString()))
      .filter((j): j is JobPublic => j !== undefined);
  }, [savedJobs, savedJobMap]);

  async function handleUnsave(jobId: bigint) {
    try {
      await unsaveMutation.mutateAsync(jobId);
      toast.success("Job removed from saved list");
    } catch {
      toast.error("Could not remove job. Please try again.");
    }
  }

  async function handleApply(jobId: bigint) {
    try {
      await applyMutation.mutateAsync(jobId);
      toast.success("Application submitted!");
    } catch {
      toast.error("Could not submit application. Please try again.");
    }
  }

  const isLoading = savedLoading || jobsLoading;

  return (
    <AppLayout sidebar={true}>
      <div className="max-w-6xl mx-auto space-y-6" data-ocid="saved_jobs.page">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground flex items-center gap-2">
              <Bookmark size={22} className="text-primary" />
              Saved Jobs
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              {savedJobsList.length} job
              {savedJobsList.length !== 1 ? "s" : ""} saved · Ready to apply
              when you are
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              navigate({
                to: "/jobs",
                search: { q: "", location: "", saved: false },
              })
            }
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-medium transition-smooth hover:bg-primary/90"
            data-ocid="saved_jobs.browse_more_button"
          >
            <Search size={15} />
            Browse More Jobs
          </button>
        </motion.div>

        {/* Content */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="glass rounded-xl p-5">
                <div className="flex gap-4 mb-4">
                  <Skeleton className="w-12 h-12 rounded-lg" />
                  <div className="flex-1">
                    <Skeleton className="h-4 w-32 mb-2" />
                    <Skeleton className="h-3 w-20" />
                  </div>
                </div>
                <Skeleton className="h-3 w-24 mb-3" />
                <div className="flex gap-2">
                  <Skeleton className="h-6 w-16 rounded-full" />
                  <Skeleton className="h-6 w-20 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        ) : savedJobsList.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass rounded-2xl p-16 text-center"
            data-ocid="saved_jobs.empty_state"
          >
            <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-5">
              <Bookmark size={36} className="text-primary" />
            </div>
            <h3 className="font-display text-xl font-bold text-foreground mb-2">
              No saved jobs yet
            </h3>
            <p className="text-muted-foreground text-sm mb-6 max-w-sm mx-auto leading-relaxed">
              Bookmark jobs you're interested in so you can come back and apply
              when you're ready. Use the bookmark icon on any job card.
            </p>
            <button
              type="button"
              onClick={() =>
                navigate({
                  to: "/jobs",
                  search: { q: "", location: "", saved: false },
                })
              }
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-display font-semibold text-sm transition-smooth hover:bg-primary/90"
              data-ocid="saved_jobs.start_browsing_button"
            >
              <Search size={16} />
              Browse Jobs
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {savedJobsList.map((job, i) => (
              <motion.div
                key={job.id.toString()}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="relative group"
                data-ocid={`saved_jobs.item.${i + 1}`}
              >
                <JobCard
                  job={job}
                  index={i}
                  isSaved={true}
                  onSave={handleUnsave}
                  onClick={() =>
                    navigate({
                      to: "/jobs/$id",
                      params: { id: job.id.toString() },
                    })
                  }
                />

                {/* Actions overlay on hover */}
                <div className="absolute bottom-0 left-0 right-0 p-4 pt-0 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-smooth">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleApply(job.id);
                    }}
                    className="flex-1 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-medium transition-smooth hover:bg-primary/90"
                    data-ocid={`saved_jobs.apply_button.${i + 1}`}
                  >
                    Apply Now
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleUnsave(job.id);
                    }}
                    className="p-2 rounded-lg bg-destructive/20 text-destructive border border-destructive/30 text-xs transition-smooth hover:bg-destructive/30"
                    aria-label="Remove from saved"
                    data-ocid={`saved_jobs.delete_button.${i + 1}`}
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Summary bar */}
        {savedJobsList.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="glass rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Bookmark size={16} className="text-primary" />
              </div>
              <div>
                <p className="text-foreground text-sm font-medium">
                  {savedJobsList.length} saved job
                  {savedJobsList.length !== 1 ? "s" : ""}
                </p>
                <p className="text-muted-foreground text-xs">
                  Apply before positions close
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  for (const j of savedJobsList) {
                    applyMutation.mutate(j.id);
                  }
                  toast.success("Applying to all saved jobs…");
                }}
                className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-medium transition-smooth hover:bg-primary/90"
                data-ocid="saved_jobs.apply_all_button"
              >
                Apply to All
              </button>
              <button
                type="button"
                onClick={() =>
                  navigate({
                    to: "/jobs",
                    search: { q: "", location: "", saved: false },
                  })
                }
                className="px-4 py-2 rounded-lg border border-border/40 text-muted-foreground text-xs transition-smooth hover:text-foreground hover:border-border"
                data-ocid="saved_jobs.find_more_button"
              >
                Find More
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </AppLayout>
  );
}
