import { Badge } from "@/components/ui/badge";
import { Bookmark, BookmarkCheck, ExternalLink, MapPin } from "lucide-react";
import { motion } from "motion/react";
import type { JobPublic } from "../types";
import { JobType } from "../types";

interface JobCardProps {
  job: JobPublic;
  index?: number;
  onSave?: (jobId: bigint) => void;
  isSaved?: boolean;
  onClick?: () => void;
}

const JOB_TYPE_LABELS: Record<JobType, string> = {
  [JobType.FullTime]: "Full Time",
  [JobType.PartTime]: "Part Time",
  [JobType.Remote]: "Remote",
};

const JOB_TYPE_COLORS: Record<JobType, string> = {
  [JobType.FullTime]: "bg-primary/20 text-primary border-primary/30",
  [JobType.PartTime]: "bg-accent/20 text-accent-foreground border-accent/30",
  [JobType.Remote]:
    "bg-[oklch(0.6_0.18_150/0.2)] text-[oklch(0.75_0.18_150)] border-[oklch(0.6_0.18_150/0.3)]",
};

function formatSalary(min: bigint, max: bigint): string {
  const minK = Number(min) / 1000;
  const maxK = Number(max) / 1000;
  if (minK === 0 && maxK === 0) return "Salary not specified";
  return `$${minK}k – $${maxK}k`;
}

function getLogoUrl(company: string, companyLogo: string): string {
  if (companyLogo?.startsWith("http")) return companyLogo;
  const slug = company
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/[^a-z0-9]/g, "");
  return `https://logo.clearbit.com/${slug}.com`;
}

export function JobCard({
  job,
  index = 0,
  onSave,
  isSaved,
  onClick,
}: JobCardProps) {
  const logoUrl = getLogoUrl(job.company, job.companyLogo);
  const typeColor =
    JOB_TYPE_COLORS[job.jobType] ?? JOB_TYPE_COLORS[JobType.FullTime];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.06 }}
      className="glass-hover rounded-xl p-5 cursor-pointer group relative"
      onClick={onClick}
      data-ocid={`job.item.${index + 1}`}
    >
      {/* Save button */}
      {onSave && (
        <button
          type="button"
          className="absolute top-4 right-4 text-muted-foreground hover:text-primary transition-colors"
          onClick={(e) => {
            e.stopPropagation();
            onSave(job.id);
          }}
          aria-label={isSaved ? "Unsave job" : "Save job"}
          data-ocid={`job.save_button.${index + 1}`}
        >
          {isSaved ? (
            <BookmarkCheck size={18} className="text-primary" />
          ) : (
            <Bookmark size={18} />
          )}
        </button>
      )}

      {/* Company logo */}
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 rounded-lg bg-card border border-border/40 flex items-center justify-center overflow-hidden flex-shrink-0">
          <img
            src={logoUrl}
            alt={`${job.company} logo`}
            className="w-10 h-10 object-contain"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src =
                `https://ui-avatars.com/api/?name=${encodeURIComponent(job.company)}&background=6366F1&color=fff&size=40&bold=true`;
            }}
          />
        </div>
        <div className="flex-1 min-w-0 pr-6">
          <h3 className="font-display font-semibold text-foreground text-base leading-tight truncate group-hover:text-primary transition-colors">
            {job.title}
          </h3>
          <p className="text-muted-foreground text-sm mt-0.5 truncate">
            {job.company}
          </p>
        </div>
      </div>

      {/* Salary */}
      <p className="text-[oklch(0.75_0.18_150)] text-sm font-medium mb-3">
        {formatSalary(job.salaryMin, job.salaryMax)}
      </p>

      {/* Footer */}
      <div className="flex items-center gap-2 flex-wrap">
        <div className="flex items-center gap-1 text-muted-foreground text-xs">
          <MapPin size={12} />
          <span className="truncate max-w-[100px]">
            {job.location || "Remote"}
          </span>
        </div>
        <Badge
          variant="outline"
          className={`text-xs px-2 py-0.5 border ${typeColor}`}
        >
          {JOB_TYPE_LABELS[job.jobType]}
        </Badge>
        {job.category && (
          <Badge
            variant="outline"
            className="text-xs px-2 py-0.5 text-muted-foreground border-border/40"
          >
            {job.category}
          </Badge>
        )}
      </div>

      {/* Hover glow effect */}
      <div
        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
        style={{ boxShadow: "0 0 0 1px oklch(0.65 0.25 300 / 0.3)" }}
      />
    </motion.div>
  );
}
