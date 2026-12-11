import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery, queryOptions } from "@tanstack/react-query";
import { getAdminContent } from "@/lib/content.functions";
const options = () =>
  queryOptions({ queryKey: ["admin-content"], queryFn: () => getAdminContent() });
export const Route = createFileRoute("/_authenticated/admin/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(options()),
  errorComponent: () => <p>Unable to load dashboard. Please refresh.</p>,
  notFoundComponent: () => <p>Dashboard not found</p>,
  component: Dashboard,
});
function Dashboard() {
  const { data } = useSuspenseQuery(options());
  return (
    <>
      <p className="text-xs font-bold uppercase tracking-widest text-accent">Overview</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-primary">
        Welcome to your workspace
      </h1>
      <p className="mt-3 text-muted-foreground">Keep your website current, clear and connected.</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {(
          [
            ["news_articles", "News articles"],
            ["projects", "Projects"],
            ["sectors", "Export sectors"],
            ["team_members", "Team members"],
          ] as const
        ).map(([key, label]) => (
          <Link
            key={key}
            to="/admin/$section"
            params={{ section: key }}
            className="rounded-2xl border bg-card p-6 shadow-xs"
          >
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="mt-3 font-display text-4xl font-bold text-primary">{data[key].length}</p>
            <p className="mt-3 text-xs text-muted-foreground">
              {data[key].filter((r) => r.published).length} published ·{" "}
              {data[key].filter((r) => !r.published).length} drafts
            </p>
          </Link>
        ))}
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border bg-card p-7">
          <h2 className="font-display text-xl font-bold text-primary">Make your next update</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Add company news, showcase a delivered project, or introduce a new team member. Save as
            a draft until it is ready.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              to="/admin/$section"
              params={{ section: "news_articles" }}
              className="rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground"
            >
              Manage news
            </Link>
            <Link
              to="/admin/$section"
              params={{ section: "menu_items" }}
              className="rounded-xl border px-4 py-3 text-sm font-semibold"
            >
              Arrange menu
            </Link>
          </div>
        </section>
        <section className="rounded-2xl border bg-card p-7">
          <h2 className="font-display text-xl font-bold text-primary">Publishing & access</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Published content updates the website when visitors reload. Drafts are visible only to
            staff. Administrators manage accounts; editors manage website content.
          </p>
          <p className="mt-4 rounded-xl bg-secondary p-4 text-sm">
            Public sign-ups are disabled. Staff accounts are created by administrators only.
          </p>
        </section>
      </div>
    </>
  );
}
