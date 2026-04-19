import type { ReactNode } from "react";
import { useAuth } from "../hooks/useAuth";
import { Navbar } from "./Navbar";
import { Sidebar } from "./Sidebar";

interface AppLayoutProps {
  children: ReactNode;
  sidebar?: boolean;
}

export function AppLayout({ children, sidebar = false }: AppLayoutProps) {
  const { isAuthenticated } = useAuth();
  const showSidebar = sidebar && isAuthenticated;

  if (showSidebar) {
    return (
      <div className="flex h-screen overflow-hidden bg-background">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <main className="flex-1 overflow-y-auto p-6">{children}</main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">{children}</main>
      <footer className="bg-card border-t border-border/40 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
          <div className="flex items-center gap-4 text-muted-foreground text-xs">
            <span className="hover:text-foreground transition-smooth cursor-pointer">
              Privacy
            </span>
            <span className="hover:text-foreground transition-smooth cursor-pointer">
              Terms
            </span>
            <span className="hover:text-foreground transition-smooth cursor-pointer">
              Support
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
