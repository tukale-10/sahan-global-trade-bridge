import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import {
  tables,
  hydrate,
  payloadSchemas,
  validateMenu,
  type ContentData,
  type ContentRow,
} from "./content-model";
import type { Database, Json } from "@/integrations/supabase/types";
export const getPublicContent = createServerFn({ method: "GET" }).handler(async () => {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  const client = createClient<Database>(process.env["SUPABASE_URL"]!, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        headers.delete("Authorization");
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
  const output = {} as ContentData;
  for (const table of tables) {
    const { data, error } = await client
      .from(table)
      .select("id,payload,published,sort_order")
      .order("sort_order");
    if (error) throw new Error("Website content is unavailable");
    output[table] = (data ?? []).map((r) => hydrate(table, r as ContentRow));
  }
  // Sign only uploaded paths referenced by published rows; never expose arbitrary private files.
  const { resolvePhotos } = await import("./content.server");
  return resolvePhotos(output);
});
export const getAdminContent = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { assertStaff } = await import("./content.server");
    await assertStaff(context.supabase, context.userId);
    const output = {} as ContentData;
    for (const table of tables) {
      const { data, error } = await context.supabase.from(table).select("*").order("sort_order");
      if (error) throw new Error("Unable to load content");
      output[table] = (data ?? []).map((r) => hydrate(table, r as ContentRow));
    }
    return output;
  });
export const saveContent = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(
    z.object({
      table: z.enum(tables),
      row: z.object({
        id: z.string().min(1).max(100),
        payload: z.record(z.string(), z.unknown()),
        published: z.boolean(),
        sort_order: z.number().int(),
      }),
    }),
  )
  .handler(async ({ context, data }) => {
    const { assertStaff } = await import("./content.server");
    await assertStaff(context.supabase, context.userId);
    const parsed = payloadSchemas[data.table].safeParse(data.row.payload);
    if (!parsed.success)
      throw new Error(parsed.error.issues[0]?.message ?? "Check the content fields");
    const payload = parsed.data;
    if (data.table === "menu_items") {
      const { data: existing } = await context.supabase.from("menu_items").select("*");
      const { data: sectors } = await context.supabase.from("sectors").select("id");
      const paths = [
        "/",
        "/about",
        "/mission-vision",
        "/our-difference",
        "/brands-certificates",
        "/services",
        "/track-record",
        "/news",
        "/contact",
        ...(sectors ?? []).map((s) => `/sectors/${s.id}`),
      ];
      validateMenu(
        [
          ...((existing ?? []).filter((r) => r.id !== data.row.id) as ContentRow[]),
          data.row as ContentRow,
        ],
        paths,
      );
    }
    if (data.table === "sectors" && payload["slug"] !== data.row.id)
      throw new Error("Sector address must match its ID");
    const { error } = await context.supabase.from(data.table).upsert({
      ...data.row,
      payload: payload as NonNullable<Json>,
      updated_at: new Date().toISOString(),
    });
    if (error) throw new Error("Content could not be saved");
    return { ok: true };
  });
export const deleteContent = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(z.object({ table: z.enum(tables), id: z.string() }))
  .handler(async ({ context, data }) => {
    const { assertStaff } = await import("./content.server");
    await assertStaff(context.supabase, context.userId);
    if (data.table === "site_headlines")
      throw new Error("Website headlines can be edited, not removed");
    if (data.table === "menu_items") {
      const { count } = await context.supabase
        .from("menu_items")
        .select("id", { count: "exact", head: true })
        .contains("payload", { parentId: data.id });
      if (count) throw new Error("Move or delete dropdown children first");
    }
    const { error } = await context.supabase.from(data.table).delete().eq("id", data.id);
    if (error) throw new Error("Unable to delete content");
    return { ok: true };
  });
// Turns a sign-in service refusal into a reason staff can act on.
function staffAccountError(
  error: { code?: string | undefined; message?: string | undefined },
  fallback: string,
) {
  console.error("[staff accounts]", error.code, error.message);
  if (error.code === "weak_password")
    return "This password is too easy to guess or has appeared in a known data leak. Choose a longer, more unusual password.";
  if (error.code === "email_exists" || error.code === "user_already_exists")
    return "A staff account with this email already exists.";
  if (error.code === "email_address_invalid" || error.code === "validation_failed")
    return "This email address was not accepted. Check it for typing mistakes.";
  return `${fallback} Please try again.`;
}
export const manageUser = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(
    z.object({
      action: z.enum(["create", "update", "delete"]),
      id: z.string().optional(),
      email: z.email().optional(),
      name: z.string().min(1).max(200).optional(),
      password: z.string().min(10).optional(),
      role: z.enum(["admin", "editor"]).optional(),
    }),
  )
  .handler(async ({ context, data }) => {
    const { assertStaff } = await import("./content.server");
    await assertStaff(context.supabase, context.userId, true);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    if (data.id === context.userId && (data.action === "delete" || data.role === "editor"))
      throw new Error("You cannot delete or demote your own account");
    if (data.id) {
      const { data: roles } = await context.supabase
        .from("user_roles")
        .select("user_id")
        .eq("role", "admin");
      if (
        roles?.length === 1 &&
        roles[0]?.user_id === data.id &&
        (data.action === "delete" || data.role === "editor")
      )
        throw new Error("Keep at least one administrator");
    }
    let id = data.id;
    if (data.action === "create") {
      if (!data.email || !data.password || !data.name || !data.role)
        throw new Error("Complete all staff fields");
      const { data: created, error } = await supabaseAdmin.auth.admin.createUser({
        email: data.email,
        password: data.password,
        email_confirm: true,
        user_metadata: { display_name: data.name },
      });
      if (error) throw new Error(staffAccountError(error, "Unable to create staff account."));
      id = created.user.id;
    }
    if (!id) throw new Error("Staff account required");
    if (data.action === "delete") {
      const { error } = await supabaseAdmin.auth.admin.deleteUser(id);
      if (error) throw new Error("Unable to delete staff account");
      return { ok: true };
    }
    if (data.password && data.action === "update") {
      const { error } = await supabaseAdmin.auth.admin.updateUserById(id, {
        password: data.password,
      });
      if (error) throw new Error(staffAccountError(error, "Unable to update password."));
    }
    if (data.name) {
      const { error } = await supabaseAdmin
        .from("profiles")
        .update({ display_name: data.name })
        .eq("id", id);
      if (error) throw new Error("Unable to update staff name");
    }
    if (data.role) {
      const { error } = await supabaseAdmin.from("user_roles").delete().eq("user_id", id);
      if (error) throw new Error("Unable to update role");
      const { error: insertError } = await supabaseAdmin
        .from("user_roles")
        .insert({ user_id: id, role: data.role });
      if (insertError) throw new Error("Unable to assign role");
    }
    return { ok: true };
  });
export const listUsers = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { assertStaff } = await import("./content.server");
    await assertStaff(context.supabase, context.userId, true);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data, error } = await supabaseAdmin.auth.admin.listUsers({ page: 1, perPage: 1000 });
    if (error) throw new Error("Unable to list staff");
    const { data: profiles } = await context.supabase.from("profiles").select("*");
    const { data: roles } = await context.supabase.from("user_roles").select("*");
    return data.users.map((u) => ({
      id: u.id,
      email: u.email ?? "",
      name: profiles?.find((p) => p.id === u.id)?.display_name ?? "Staff",
      role: roles?.find((r) => r.user_id === u.id)?.role ?? "none",
      lastSignIn: u.last_sign_in_at ?? "",
    }));
  });

export const reorderContent = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(
    z.object({
      table: z.enum(tables),
      id: z.string(),
      direction: z.union([z.literal(-1), z.literal(1)]),
    }),
  )
  .handler(async ({ context, data }) => {
    const { assertStaff } = await import("./content.server");
    await assertStaff(context.supabase, context.userId);
    const { data: rows, error } = await context.supabase
      .from(data.table)
      .select("*")
      .order("sort_order")
      .order("id");
    if (error) throw new Error("Unable to load ordering");
    const { reorderRows } = await import("./content-model");
    const reordered = reorderRows(rows as ContentRow[], data.id, data.direction);
    const { error: writeError } = await context.supabase
      .from(data.table)
      .upsert(reordered.map((r) => ({ ...r, payload: r.payload as NonNullable<Json> })));
    if (writeError) throw new Error("Unable to reorder items");
    return { ok: true };
  });
