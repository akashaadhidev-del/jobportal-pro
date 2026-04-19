import type { Role } from "../types";

interface RoleBadgeProps {
  role: Role;
}

const ROLE_STYLES: Record<string, string> = {
  JobSeeker: "bg-primary/15 text-primary border border-primary/30",
  Employer:
    "bg-[oklch(0.65_0.22_40/0.15)] text-[oklch(0.75_0.22_40)] border border-[oklch(0.65_0.22_40/0.3)]",
  Admin: "bg-destructive/15 text-destructive border border-destructive/30",
};

const ROLE_LABELS: Record<string, string> = {
  JobSeeker: "Job Seeker",
  Employer: "Employer",
  Admin: "Admin",
};

export function RoleBadge({ role }: RoleBadgeProps) {
  const style = ROLE_STYLES[role] ?? ROLE_STYLES.JobSeeker;
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${style}`}
    >
      {ROLE_LABELS[role] ?? role}
    </span>
  );
}
