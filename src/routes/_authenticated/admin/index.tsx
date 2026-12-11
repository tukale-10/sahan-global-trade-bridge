import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import {
  ArrowUpRight,
  Newspaper,
  Briefcase,
  Layers,
  Contact,
  FileText,
  Menu,
  Type,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { getAdminContent } from "@/lib/content.functions";
const options = () =>
  queryOptions({ queryKey: ["admin-content"], queryFn: () => getAdminContent() });
export const Route = createFileRoute("/_authenticated/admin/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(options()),
  errorComponent: () => <p>Unable to load dashboard. Please refresh.</p>,
  notFoundComponent: () => <p>Dashboard not found</p>,
  component: Dashboard,
});
const sections = [
  ["news_articles", "News articles", Newspaper, "Share company updates"],
  ["projects", "Projects", Briefcase, "Showcase your track record"],
  ["sectors", "Export sectors", Layers, "Manage sectors and photography"],
  ["team_members", "Team members", Contact, "Keep your team up to date"],
] as const;
function Dashboard() {
  const { data } = useSuspenseQuery(options());
  const all = Object.values(data).flat();
  const published = all.filter((row) => row.published).length;
  const drafts = all.length - published;
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
            Your website, at a glance
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Welcome to your workspace
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            A clear view of your content. A simple place to make it better.
          </p>
        </div>
        <span className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-2 text-xs font-medium text-primary">
          <ShieldCheck className="size-4" />
          Staff-only access
        </span>
      </div>
      <section className="relative overflow-hidden rounded-3xl bg-navy-deep p-6 text-primary-foreground sm:p-8">
        <div className="pointer-events-none absolute -right-20 -top-24 size-80 rounded-full border border-primary-foreground/10" />
        <div className="pointer-events-none absolute -right-8 -top-12 size-56 rounded-full border border-primary-foreground/10" />
        <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent">
              Sahan Export · Content studio
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold sm:text-3xl">
              Your next story starts here.
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-primary-foreground/60">
              Share an update, highlight a delivered project, or refresh the way your business is
              presented.
            </p>
            <Link
              to="/admin/$section"
              params={{ section: "news_articles" }}
              className="mt-5 inline-flex min-h-11 items-center gap-3 rounded-xl bg-accent px-4 text-xs font-bold text-accent-foreground"
            >
              Manage news
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 p-5">
              <CheckCircle2 className="size-5 text-accent" />
              <p className="mt-4 font-display text-3xl font-bold">{published}</p>
              <p className="mt-1 text-xs text-primary-foreground/60">Published items</p>
            </div>
            <div className="rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 p-5">
              <FileText className="size-5 text-accent" />
              <p className="mt-4 font-display text-3xl font-bold">{drafts}</p>
              <p className="mt-1 text-xs text-primary-foreground/60">Saved drafts</p>
            </div>
          </div>
        </div>
      </section>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {sections.map(([key, label, Icon, description]) => (
          <Link
            key={key}
            to="/admin/$section"
            params={{ section: key }}
            className="group rounded-2xl border bg-card p-5 shadow-xs transition-colors hover:border-primary/30"
          >
            <div className="flex items-center justify-between">
              <span className="flex size-10 items-center justify-center rounded-xl bg-secondary text-primary">
                <Icon className="size-5" />
              </span>
              <ArrowUpRight className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>
            <div className="mt-5 flex items-baseline justify-between gap-2">
              <h2 className="text-sm font-semibold">{label}</h2>
              <span className="font-display text-3xl font-bold">{data[key].length}</span>
            </div>
            <p className="mt-1 text-[11px] text-muted-foreground">{description}</p>
            <div className="mt-5 flex items-center gap-2 border-t pt-3 text-[11px] text-muted-foreground">
              <span className="size-1.5 rounded-full bg-primary" />
              {data[key].filter((r) => r.published).length} published
              <span className="ml-auto">{data[key].filter((r) => !r.published).length} drafts</span>
            </div>
          </Link>
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <section className="overflow-hidden rounded-2xl border bg-card">
          <div className="border-b p-5 sm:px-6">
            <h2 className="font-display text-lg font-bold">Website essentials</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Fine-tune the details visitors see first.
            </p>
          </div>
          {(
            [
              [
                "site_headlines",
                "Headlines & banners",
                "Refresh your home and About page introductions.",
                Type,
              ],
              [
                "menu_items",
                "Navigation & dropdowns",
                "Arrange existing links and organize your website menu.",
                Menu,
              ],
            ] as const
          ).map(([key, title, text, Icon]) => (
            <Link
              key={key}
              to="/admin/$section"
              params={{ section: key }}
              className="flex items-center gap-4 border-b p-5 transition-colors last:border-b-0 hover:bg-secondary/50 sm:px-6"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                <Icon className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-semibold">{title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{text}</p>
              </div>
              <ArrowUpRight className="size-4 shrink-0 text-muted-foreground" />
            </Link>
          ))}
        </section>
        <section className="rounded-2xl border bg-card p-6">
          <span className="flex size-10 items-center justify-center rounded-xl bg-accent/15 text-primary">
            <ShieldCheck className="size-5" />
          </span>
          <h2 className="mt-4 font-display text-lg font-bold">Publish with confidence</h2>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            Save work as a draft until it is ready. Published changes appear when visitors reload
            the website.
          </p>
          <div className="mt-5 rounded-xl bg-secondary/70 p-4 text-xs leading-relaxed">
            <p className="font-semibold">A workspace for your team</p>
            <p className="mt-2 text-muted-foreground">
              Administrators manage accounts. Editors manage content. Public sign-ups are disabled.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
