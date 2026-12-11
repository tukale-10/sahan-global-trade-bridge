import { createFileRoute, Link, Outlet, useRouterState, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Newspaper,
  Briefcase,
  Users,
  Layers,
  Type,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  LogOut,
  ExternalLink,
  Contact,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { company } from "@/data/site";
import { supabase } from "@/integrations/supabase/client";
const items = [
  ["dashboard", "Dashboard", LayoutDashboard],
  ["news_articles", "News", Newspaper],
  ["projects", "Track Record", Briefcase],
  ["sectors", "Sectors & Photos", Layers],
  ["team_members", "Team", Contact],
  ["site_headlines", "Website Headlines", Type],
  ["menu_items", "Menu Navigation", Menu],
  ["users", "Staff Users", Users],
] as const;
export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [{ title: "Admin | Sahan Export" }, { name: "robots", content: "noindex,nofollow" }],
  }),
  component: AdminLayout,
});
function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(max-width: 767px)").matches) setCollapsed(true);
  }, []);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { staffRole } = Route.useRouteContext();
  const navigate = useNavigate();
  const query = useQueryClient();
  return (
    <div className="flex min-h-screen bg-secondary/60">
      <aside
        className={`${collapsed ? "w-16" : "w-16 md:w-60"} sticky top-0 flex h-dvh shrink-0 flex-col border-r bg-navy-deep text-primary-foreground`}
      >
        <Link
          to="/admin"
          className="flex h-24 items-center justify-center border-b border-primary-foreground/10 px-3"
        >
          {collapsed ? (
            <span className="font-display font-bold text-accent">S</span>
          ) : (
            <img
              src={company.logo}
              alt="Sahan Export"
              className="hidden w-44 rounded-lg bg-background p-2 md:block"
            />
          )}
        </Link>
        <nav aria-label="Admin navigation" className="flex-1 space-y-1 overflow-y-auto p-2 pt-6">
          {items
            .filter(([id]) => id !== "users" || staffRole === "admin")
            .map(([id, label, Icon]) => (
              <Link
                key={id}
                to={id === "dashboard" ? "/admin" : "/admin/$section"}
                {...(id === "dashboard" ? {} : { params: { section: id } })}
                title={label}
                className={`flex min-h-12 items-center gap-3 rounded-xl px-3 text-sm font-medium ${pathname === (id === "dashboard" ? "/admin" : `/admin/${id}`) ? "bg-accent text-accent-foreground" : "text-primary-foreground/70 hover:bg-primary-foreground/10"}`}
              >
                <Icon className="size-5 shrink-0" />
                {!collapsed && <span className="hidden md:inline">{label}</span>}
              </Link>
            ))}
        </nav>
        <div className="border-t border-primary-foreground/10 p-2">
          <Button
            aria-label="Sign out"
            variant="ghost"
            className="w-full justify-start px-2 text-primary-foreground"
            onClick={async () => {
              await query.cancelQueries();
              query.clear();
              await supabase.auth.signOut();
              await navigate({ to: "/auth", replace: true });
            }}
          >
            <LogOut className="size-5" />
            {!collapsed && <span className="hidden md:inline">Sign out</span>}
          </Button>
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <header className="flex h-24 items-center justify-between gap-3 border-b bg-background px-4 sm:px-8">
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="icon"
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              onClick={() => setCollapsed(!collapsed)}
            >
              {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
            </Button>
            <span className="hidden text-sm font-semibold text-muted-foreground sm:inline">
              Sahan / Staff workspace
            </span>
          </div>
          <Link to="/" className="flex items-center gap-2 text-sm font-semibold">
            View website
            <ExternalLink className="size-4" />
          </Link>
        </header>
        <main className="p-4 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
