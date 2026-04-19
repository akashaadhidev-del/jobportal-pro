import { Link } from "@tanstack/react-router";
import { Bell, Briefcase, Menu, Search, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { Button } from "./Button";
import { RoleBadge } from "./RoleBadge";

export function Navbar() {
  const { user, role, isAuthenticated, login, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border/40 shadow-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2.5 flex-shrink-0"
          data-ocid="nav.logo.link"
        >
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Briefcase size={16} className="text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-lg text-foreground hidden sm:block">
            Workforce
          </span>
        </Link>

        {/* Desktop nav links */}
        <nav className="hidden md:flex items-center gap-6">
          <Link
            to="/jobs"
            search={{ q: "", location: "", saved: false }}
            className="text-sm text-muted-foreground hover:text-foreground transition-smooth font-medium"
            data-ocid="nav.jobs.link"
          >
            Jobs
          </Link>
          <Link
            to="/"
            className="text-sm text-muted-foreground hover:text-foreground transition-smooth font-medium"
            data-ocid="nav.companies.link"
          >
            Companies
          </Link>
          <Link
            to="/"
            className="text-sm text-muted-foreground hover:text-foreground transition-smooth font-medium"
            data-ocid="nav.career.link"
          >
            Career Advice
          </Link>
        </nav>

        {/* Search icon */}
        <div className="flex-1 max-w-xs hidden lg:block">
          <Link
            to="/jobs"
            search={{ q: "", location: "", saved: false }}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-muted/40 border border-border/30 text-muted-foreground text-sm hover:bg-muted/70 transition-smooth"
            data-ocid="nav.search.link"
          >
            <Search size={14} />
            <span>Search jobs...</span>
          </Link>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {isAuthenticated && user ? (
            <>
              <button
                type="button"
                className="w-9 h-9 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-muted/50 hover:text-foreground transition-smooth relative"
                aria-label="Notifications"
                data-ocid="nav.notifications.button"
              >
                <Bell size={18} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary" />
              </button>
              <Link
                to="/dashboard"
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-muted/50 transition-smooth"
                data-ocid="nav.profile.link"
              >
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold text-sm flex-shrink-0">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-medium text-foreground leading-tight">
                    {user.name}
                  </p>
                  {role && <RoleBadge role={role} />}
                </div>
              </Link>
              <button
                type="button"
                onClick={logout}
                className="hidden md:block text-xs text-muted-foreground hover:text-foreground px-2 py-1.5 rounded-lg hover:bg-muted/50 transition-smooth"
                data-ocid="nav.logout_button"
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Button
                variant="ghost"
                size="sm"
                onClick={login}
                data-ocid="nav.login_button"
              >
                Sign in
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={login}
                className="hidden sm:inline-flex"
                data-ocid="nav.register_button"
              >
                Get Started
              </Button>
            </>
          )}

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="md:hidden w-9 h-9 flex items-center justify-center text-muted-foreground hover:text-foreground"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-border/40 bg-card px-4 py-3 space-y-1">
          <Link
            to="/jobs"
            search={{ q: "", location: "", saved: false }}
            className="block py-2 text-sm text-muted-foreground hover:text-foreground"
            onClick={() => setMenuOpen(false)}
          >
            Jobs
          </Link>
          {isAuthenticated && (
            <Link
              to="/dashboard"
              className="block py-2 text-sm text-muted-foreground hover:text-foreground"
              onClick={() => setMenuOpen(false)}
            >
              Dashboard
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
