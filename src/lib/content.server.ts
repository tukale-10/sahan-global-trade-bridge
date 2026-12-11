import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import type { ContentData } from "./content-model";
export async function assertStaff(client: SupabaseClient<Database>, id: string, adminOnly = false) {
  const { data: admin, error } = await client.rpc("has_role", { _user_id: id, _role: "admin" });
  if (error) throw new Error("Unable to verify staff access");
  if (admin) return;
  if (!adminOnly) {
    const { data: editor } = await client.rpc("has_role", { _user_id: id, _role: "editor" });
    if (editor) return;
  }
  throw new Error("You do not have permission for this action");
}
export async function resolvePhotos(data: ContentData) {
  const paths = new Set<string>();
  const scan = (v: unknown): void => {
    if (typeof v === "string" && v.startsWith("storage:")) paths.add(v.slice(8));
    else if (Array.isArray(v)) v.forEach(scan);
    else if (v && typeof v === "object") Object.values(v).forEach(scan);
  };
  scan(data);
  if (!paths.size) return data;
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const replacements = new Map<string, string>();
  for (const path of paths) {
    const { data: signed } = await supabaseAdmin.storage
      .from("website-photos")
      .createSignedUrl(path, 3600);
    if (signed) replacements.set("storage:" + path, signed.signedUrl);
  }
  const replace = (v: any): any =>
    typeof v === "string"
      ? (replacements.get(v) ?? v)
      : Array.isArray(v)
        ? v.map(replace)
        : v && typeof v === "object"
          ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, replace(x)]))
          : v;
  return replace(data) as ContentData;
}
