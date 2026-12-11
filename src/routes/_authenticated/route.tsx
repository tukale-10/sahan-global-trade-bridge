import { createFileRoute, redirect, Outlet } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) throw redirect({ to: "/auth" });
    const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", user.id);
    if (!roles?.length) throw redirect({ to: "/auth" });
    return {
      staffUser: user,
      staffRole: roles.some((r) => r.role === "admin") ? "admin" : "editor",
    };
  },
  component: () => <Outlet />,
});
