import { Link, useRouterState } from "@tanstack/react-router";
import {
  BarChart3,
  Bookmark,
  Briefcase,
  ChevronRight,
  FileText,
  LayoutDashboard,
  List,
  LogOut,
  PlusCircle,
  Search,
  Settings,
  User,
  Users,
} from "lucide-react";
import { Role } from "../backend";
import { useAuth } from "../hooks/useAuth";
import { RoleBadge } from "./RoleBadge";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const SEEKER_NAV: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Browse Jobs", href: "/jobs", icon: Search },
  { label: "My Applications", href: "/applications", icon: FileText },
  { label: "Saved Jobs", href: "/jobs?saved=true", icon: Bookmark },
  { label: "Profile", href: "/profile", icon: User },
];

const EMPLOYER_NAV: NavItem[] = [
  { label: "Dashboard", href: "/employer-dashboard", icon: LayoutDashboard },
  { label: "Post a Job", href: "/post-job", icon: PlusCircle },
  { label: "My Listings", href: "/my-listings", icon: List },
  { label: "Applicants", href: "/my-listings", icon: Users },
  { label: "Company Profile", href: "/company-profile", icon: Briefcase },
];

const ADMIN_NAV: NavItem[] = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Users", href: "/admin/users", icon: Users },
  { label: "Analytics", href: "/admin/analytics", icon: BarChart3 },
  { label: "All Jobs", href: "/jobs", icon: Briefcase },
];

export function Sidebar() {
  const { user, role, logout, isAuthenticated } = useAuth();
  const router = useRouterState();
  const currentPath = router.location.pathname;

  const navItems =
    role === Role.Employer
      ? EMPLOYER_NAV
      : role === Role.Admin
        ? ADMIN_NAV
        : SEEKER_NAV;

  return (
    <aside className="w-64 h-full flex flex-col glass border-r border-border/40">
      {/* Logo */}
      <div className="p-6 border-b border-border/30">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Briefcase size={16} className="text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-lg text-foreground">
            Workforce
          </span>
        </Link>
      </div>

      {/* User info */}
      {isAuthenticated && user && (
        <div className="p-4 border-b border-border/30">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold text-sm flex-shrink-0">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm text-foreground truncate">
                {user.name}
              </p>
              {role && <RoleBadge role={role} />}
            </div>
          </div>
        </div>
      )}

      {/* Nav items */}
      <nav className="flex-1 p-3 overflow-y-auto">
        <ul className="space-y-0.5">
          {navItems.map((item) => {
            const isActive =
              currentPath === item.href.split("?")[0] ||
              (item.href !== "/" &&
                item.href.includes("/") &&
                item.href.split("?")[0].length > 1 &&
                currentPath.startsWith(item.href.split("?")[0]) &&
                item.href.split("?")[0] !== "/dashboard" &&
                item.href.split("?")[0] !== "/employer-dashboard" &&
                item.href.split("?")[0] !== "/admin");
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  to={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-smooth group ${
                    isActive
                      ? "bg-primary/15 text-primary"
                      : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                  }`}
                  data-ocid={`nav.${item.label.toLowerCase().replace(/\s+/g, "_")}.link`}
                >
                  <Icon
                    size={16}
                    className={
                      isActive ? "text-primary" : "group-hover:text-foreground"
                    }
                  />
                  <span className="flex-1">{item.label}</span>
                  {isActive && (
                    <ChevronRight size={14} className="text-primary" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom actions */}
      <div className="p-3 border-t border-border/30 space-y-0.5">
        <Link
          to="/profile"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:bg-muted/50 hover:text-foreground transition-smooth"
          data-ocid="nav.settings.link"
        >
          <Settings size={16} />
          <span>Settings</span>
        </Link>
        {isAuthenticated && (
          <button
            type="button"
            onClick={logout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:bg-destructive/10 hover:text-destructive transition-smooth"
            data-ocid="nav.logout_button"
          >
            <LogOut size={16} />
            <span>Sign out</span>
          </button>
        )}
      </div>
    </aside>
  );
}
