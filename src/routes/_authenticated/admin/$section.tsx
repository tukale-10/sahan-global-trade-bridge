import { createFileRoute, notFound } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { getAdminContent } from "@/lib/content.functions";
import { ContentEditor, StaffEditor } from "@/components/admin/Editors";
import { tables, type ContentTable } from "@/lib/content-model";
const options = () =>
  queryOptions({ queryKey: ["admin-content"], queryFn: () => getAdminContent() });
export const Route = createFileRoute("/_authenticated/admin/$section")({
  beforeLoad: ({ params }) => {
    if (params.section !== "users" && !tables.includes(params.section as ContentTable))
      throw notFound();
  },
  loader: ({ context }) => context.queryClient.ensureQueryData(options()),
  errorComponent: () => <p>Unable to load this section. Refresh to try again.</p>,
  notFoundComponent: () => <p>Section not found</p>,
  component: Section,
});
function Section() {
  const { section } = Route.useParams();
  const { staffRole } = Route.useRouteContext();
  const { data } = useSuspenseQuery(options());
  if (section === "users")
    return staffRole === "admin" ? (
      <StaffEditor />
    ) : (
      <p>Only administrators can manage staff accounts.</p>
    );
  return <ContentEditor key={section} table={section as ContentTable} data={data} />;
}
