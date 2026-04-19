import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, ShieldOff, UserCheck, UserX } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { AppLayout } from "../components/AppLayout";
import { Button } from "../components/Button";
import { useDeactivateUser, useListUsers } from "../hooks/useQueries";
import type { UserPublic } from "../types";

const ROLE_COLORS: Record<string, string> = {
  Admin: "bg-primary/15 text-primary border-primary/20",
  Employer:
    "bg-[oklch(0.6_0.18_150)]/15 text-[oklch(0.6_0.18_150)] border-[oklch(0.6_0.18_150)]/20",
  JobSeeker: "bg-muted text-muted-foreground border-border/40",
};

function UserRow({
  user,
  index,
  onDeactivate,
  isDeactivating,
}: {
  user: UserPublic;
  index: number;
  onDeactivate: (user: UserPublic) => void;
  isDeactivating: boolean;
}) {
  const roleStr =
    typeof user.role === "string"
      ? user.role
      : ((user.role as { __kind__: string }).__kind__ ?? String(user.role));
  const initial = user.name.charAt(0).toUpperCase();

  return (
    <motion.tr
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.2, delay: index * 0.04 }}
      className="border-b border-border/30 hover:bg-muted/20 transition-smooth"
      data-ocid={`admin_users.item.${index + 1}`}
    >
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center text-primary font-semibold text-sm flex-shrink-0">
            {initial}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-foreground truncate max-w-[160px]">
              {user.name}
            </p>
          </div>
        </div>
      </td>
      <td className="px-4 py-3">
        <span className="text-sm text-muted-foreground truncate max-w-[200px] block">
          {user.email}
        </span>
      </td>
      <td className="px-4 py-3">
        <span
          className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${ROLE_COLORS[roleStr] ?? ROLE_COLORS.JobSeeker}`}
        >
          {roleStr}
        </span>
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-1.5">
          {user.isActive ? (
            <UserCheck size={14} className="text-[oklch(0.6_0.18_150)]" />
          ) : (
            <UserX size={14} className="text-destructive" />
          )}
          <span
            className={`text-xs font-medium ${user.isActive ? "text-[oklch(0.6_0.18_150)]" : "text-destructive"}`}
          >
            {user.isActive ? "Active" : "Inactive"}
          </span>
        </div>
      </td>
      <td className="px-4 py-3">
        {user.isActive && roleStr !== "Admin" && (
          <Button
            variant="outline"
            size="sm"
            isLoading={isDeactivating}
            onClick={() => onDeactivate(user)}
            className="text-destructive border-destructive/30 hover:bg-destructive/10 hover:border-destructive/60 text-xs"
            data-ocid={`admin_users.deactivate_button.${index + 1}`}
          >
            <ShieldOff size={12} />
            Deactivate
          </Button>
        )}
      </td>
    </motion.tr>
  );
}

export default function AdminUsersPage() {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("All");

  const { data: users = [], isLoading } = useListUsers();
  const deactivateMutation = useDeactivateUser();

  const roleStr = (u: UserPublic) =>
    typeof u.role === "string"
      ? u.role
      : ((u.role as { __kind__: string }).__kind__ ?? String(u.role));

  const filtered = users.filter((u) => {
    const matchSearch =
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === "All" || roleStr(u) === roleFilter;
    return matchSearch && matchRole;
  });

  const handleDeactivate = (user: UserPublic) => {
    deactivateMutation.mutate(user.id, {
      onSuccess: () => toast.success(`${user.name} has been deactivated`),
      onError: () => toast.error("Failed to deactivate user"),
    });
  };

  const ROLES = ["All", "Admin", "Employer", "JobSeeker"];
  const totalActive = users.filter((u) => u.isActive).length;

  return (
    <AppLayout sidebar>
      <div className="max-w-7xl mx-auto space-y-6" data-ocid="admin_users.page">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">
              User Management
            </h1>
            <p className="text-muted-foreground text-sm mt-0.5">
              {users.length} total users · {totalActive} active
            </p>
          </div>
        </motion.div>

        {/* Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.08 }}
          className="glass rounded-xl p-4 flex flex-col sm:flex-row gap-3"
        >
          <div className="relative flex-1">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              type="text"
              placeholder="Search by name or email…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 bg-background/60 border-border/50 text-sm h-9"
              data-ocid="admin_users.search_input"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {ROLES.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRoleFilter(r)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-smooth border ${
                  roleFilter === r
                    ? "bg-primary/15 text-primary border-primary/30"
                    : "border-border/40 text-muted-foreground hover:bg-muted/40 hover:text-foreground"
                }`}
                data-ocid={`admin_users.role_filter.${r.toLowerCase()}`}
              >
                {r}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Table */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.12 }}
          className="glass rounded-xl overflow-hidden"
          data-ocid="admin_users.table"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/40 bg-muted/20">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    User
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Email
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Role
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Status
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  ["r1", "r2", "r3", "r4", "r5"].map((rk) => (
                    <tr key={rk} className="border-b border-border/20">
                      {["c1", "c2", "c3", "c4", "c5"].map((ck) => (
                        <td key={ck} className="px-4 py-3">
                          <Skeleton className="h-5 w-full rounded" />
                        </td>
                      ))}
                    </tr>
                  ))
                ) : filtered.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-4 py-12 text-center"
                      data-ocid="admin_users.empty_state"
                    >
                      <div className="flex flex-col items-center gap-2 text-muted-foreground">
                        <UserX size={32} className="opacity-40" />
                        <p className="text-sm">No users match your search</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  filtered.map((user, idx) => (
                    <UserRow
                      key={user.id.toString()}
                      user={user}
                      index={idx}
                      onDeactivate={handleDeactivate}
                      isDeactivating={deactivateMutation.isPending}
                    />
                  ))
                )}
              </tbody>
            </table>
          </div>
          {!isLoading && filtered.length > 0 && (
            <div className="px-4 py-3 border-t border-border/30 flex items-center justify-between">
              <p className="text-xs text-muted-foreground">
                Showing {filtered.length} of {users.length} users
              </p>
              <Badge
                variant="outline"
                className="text-xs border-border/40 text-muted-foreground"
              >
                {totalActive} active
              </Badge>
            </div>
          )}
        </motion.div>
      </div>
    </AppLayout>
  );
}
