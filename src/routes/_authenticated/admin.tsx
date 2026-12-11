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
  ChevronRight,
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
  const sectionLabel =
    items.find(([id]) => pathname === (id === "dashboard" ? "/admin" : `/admin/${id}`))?.[1] ??
    "Dashboard";
  const navigate = useNavigate();
  const query = useQueryClient();
  return (
    <div className="flex min-h-screen bg-secondary/50">
      <aside
        className={`${collapsed ? "w-16" : "w-16 md:w-64"} sticky top-0 flex h-dvh shrink-0 flex-col border-r bg-navy-deep text-primary-foreground`}
      >
        <Link
          to="/admin"
          className="flex h-22 items-center justify-center border-b border-primary-foreground/10 px-3"
        >
          {collapsed ? (
            <span className="font-display font-bold text-accent">S</span>
          ) : (
            <img
              src={company.logo}
              alt="Sahan Export"
              className="hidden w-44 rounded-xl bg-background p-3 md:block"
            />
          )}
        </Link>
        <nav
          aria-label="Admin navigation"
          className="flex-1 space-y-1.5 overflow-y-auto p-2 pt-6 md:px-3"
        >
          {!collapsed && (
            <p className="mb-4 hidden px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-primary-foreground/40 md:block">
              Website workspace
            </p>
          )}
          {items
            .filter(([id]) => id !== "users" || staffRole === "admin")
            .map(([id, label, Icon]) => (
              <Link
                key={id}
                to={id === "dashboard" ? "/admin" : "/admin/$section"}
                {...(id === "dashboard" ? {} : { params: { section: id } })}
                title={label}
                aria-current={
                  pathname === (id === "dashboard" ? "/admin" : `/admin/${id}`) ? "page" : undefined
                }
                className={`flex min-h-12 items-center gap-3 rounded-xl px-3 text-[13px] font-medium transition-colors ${pathname === (id === "dashboard" ? "/admin" : `/admin/${id}`) ? "bg-primary-foreground/10 text-primary-foreground ring-1 ring-primary-foreground/10" : "text-primary-foreground/60 hover:bg-primary-foreground/5 hover:text-primary-foreground"}`}
              >
                <Icon
                  className={`size-5 shrink-0 ${pathname === (id === "dashboard" ? "/admin" : `/admin/${id}`) ? "text-accent" : ""}`}
                />
                {!collapsed && <span className="hidden md:inline">{label}</span>}
              </Link>
            ))}
        </nav>
        <div className="border-t border-primary-foreground/10 p-2 md:p-3">
          {!collapsed && (
            <div className="mb-3 hidden items-center gap-3 rounded-xl bg-primary-foreground/5 p-3 md:flex">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
                SE
              </span>
              <div>
                <p className="text-xs font-semibold">Staff workspace</p>
                <p className="mt-1 text-[10px] capitalize text-primary-foreground/50">
                  {staffRole === "admin" ? "Administrator" : "Editor"}
                </p>
              </div>
            </div>
          )}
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
        <header className="sticky top-0 z-20 flex h-22 items-center justify-between gap-3 border-b bg-background/95 px-4 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="icon"
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
              onClick={() => setCollapsed(!collapsed)}
            >
              {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
            </Button>
            <div className="hidden items-center gap-2 text-xs sm:flex">
              <span className="text-muted-foreground">Workspace</span>
              <ChevronRight className="size-3 text-muted-foreground" />
              <span className="font-semibold">{sectionLabel}</span>
            </div>
          </div>
          <Link
            to="/"
            className="flex min-h-11 items-center gap-2 rounded-xl border bg-card px-3 text-xs font-semibold transition-colors hover:bg-secondary"
          >
            View website
            <ExternalLink className="size-4" />
          </Link>
        </header>
        <main className="mx-auto max-w-[1600px] p-4 sm:p-8 lg:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
