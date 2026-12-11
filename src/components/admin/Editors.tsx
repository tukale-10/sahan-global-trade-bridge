import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  Plus,
  Pencil,
  Trash2,
  ArrowUp,
  ArrowDown,
  Upload,
  Save,
  X,
  Search,
  FileText,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import {
  saveContent,
  deleteContent,
  manageUser,
  listUsers,
  reorderContent,
} from "@/lib/content.functions";
import { type ContentData, type ContentRow, type ContentTable } from "@/lib/content-model";
const input =
  "mt-2 min-h-11 w-full rounded-xl border bg-background px-3 py-2 text-sm transition-shadow focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50";
const names: Record<ContentTable, string> = {
  news_articles: "News",
  projects: "Track Record",
  sectors: "Sectors & Photos",
  team_members: "Team",
  site_headlines: "Website Headlines",
  menu_items: "Menu Navigation",
};
const fields: Record<ContentTable, [string, string, string][]> = {
  news_articles: [
    ["title", "Title", "text"],
    ["description", "Summary", "textarea"],
    ["body", "Article", "textarea"],
    ["date", "Publication date", "date"],
    ["image", "Cover photo", "image"],
  ],
  projects: [
    ["title", "Project title", "text"],
    ["location", "Location", "text"],
    ["category", "Category", "text"],
    ["details", "Project description (one paragraph per line)", "lines"],
    ["image", "Project photo", "image"],
  ],
  sectors: [
    ["title", "Sector title", "text"],
    ["slug", "Sector address", "slug"],
    ["summary", "Card summary", "textarea"],
    ["tagline", "Tagline", "text"],
    ["intro", "Overview (one paragraph per line)", "lines"],
    ["img", "Sector cover photo", "image"],
    ["gallery", "Gallery photos (one URL per line)", "gallery"],
    ["note", "Additional note", "textarea"],
  ],
  team_members: [
    ["name", "Name", "text"],
    ["role", "Job title", "text"],
    ["email", "Email", "email"],
    ["phones", "Phone numbers (one per line)", "lines"],
  ],
  site_headlines: [
    ["title", "Headline", "text"],
    ["description", "Description", "textarea"],
    ["eyebrow", "Small headline", "text"],
    ["image", "Banner photo", "image"],
  ],
  menu_items: [
    ["label", "Menu label", "text"],
    ["path", "Destination", "destination"],
    ["parentId", "Dropdown parent", "parent"],
  ],
};
export function ContentEditor({ table, data }: { table: ContentTable; data: ContentData }) {
  const query = useQueryClient();
  const save = useServerFn(saveContent);
  const remove = useServerFn(deleteContent);
  const reorder = useServerFn(reorderContent);
  const [editing, setEditing] = useState<ContentRow | null>(null);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [uploading, setUploading] = useState(false);
  const refresh = async () => {
    await query.invalidateQueries({ queryKey: ["admin-content"] });
    await query.invalidateQueries({ queryKey: ["public-content"] });
  };
  const mutation = useMutation({
    mutationFn: save,
    onSuccess: async () => {
      setEditing(null);
      setError("");
      await refresh();
    },
    onError: (e) => setError(e.message),
  });
  const deletion = useMutation({
    mutationFn: remove,
    onSuccess: refresh,
    onError: (e) => setError(e.message),
  });
  const rows = data[table];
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
    ...data.sectors.map((s) => `/sectors/${s.id}`),
  ];
  const update = (key: string, value: any) =>
    setEditing((current) =>
      current ? { ...current, payload: { ...current.payload, [key]: value } } : null,
    );
  async function upload(file: File | undefined, key: string) {
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      if (
        !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
        file.size > 10 * 1024 * 1024
      )
        throw new Error("Choose a JPG, PNG or WebP photo under 10 MB");
      const path =
        crypto.randomUUID() +
        "." +
        (file.type === "image/jpeg" ? "jpg" : file.type === "image/png" ? "png" : "webp");
      const { error } = await supabase.storage
        .from("website-photos")
        .upload(path, file, { contentType: file.type });
      if (error) throw new Error("Photo upload failed");
      if (key === "gallery") update(key, [...(editing?.payload[key] ?? []), "storage:" + path]);
      else update(key, "storage:" + path);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to upload");
    } finally {
      setUploading(false);
    }
  }
  const ordering = useMutation({
    mutationFn: reorder,
    onSuccess: refresh,
    onError: (e) => setError(e.message),
  });
  function move(row: ContentRow, direction: -1 | 1) {
    ordering.mutate({ data: { table, id: row.id, direction } });
  }
  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-accent">
            Website management
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-primary">{names[table]}</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {table === "menu_items"
              ? "Add links to existing pages, arrange their order, and group them in dropdowns."
              : "Edit existing content or add something new. Published updates appear on the website."}
          </p>
        </div>
        {table !== "site_headlines" && (
          <Button
            onClick={() => {
              const id = crypto.randomUUID();
              setError("");
              setEditing({
                id,
                payload: Object.fromEntries(
                  fields[table].map(([k, , type]) => [
                    k,
                    type === "lines" || type === "gallery" ? [] : "",
                  ]),
                ),
                published: false,
                sort_order: Math.max(-1, ...rows.map((r) => r.sort_order)) + 1,
              });
            }}
          >
            <Plus className="size-4" />
            Add {table === "menu_items" ? "menu item" : "new"}
          </Button>
        )}
      </div>
      <div className="mt-7 flex flex-wrap items-center gap-3 rounded-2xl border bg-card p-4">
        <div className="mr-auto flex items-center gap-2 text-xs text-muted-foreground">
          <FileText className="size-4" />
          <span className="font-semibold text-foreground">{rows.length} items</span>
          <span className="mx-1">·</span>
          {rows.filter((r) => r.published).length} published<span className="mx-1">·</span>
          {rows.filter((r) => !r.published).length} drafts
        </div>
        <label className="relative block w-full sm:w-64">
          <span className="sr-only">Search</span>
          <Search className="pointer-events-none absolute left-3 top-3.5 size-4 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search this section"
            className="min-h-11 w-full rounded-xl border bg-secondary/40 py-2 pl-10 pr-3 text-xs focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </label>
      </div>
      {error && !editing && (
        <p role="alert" className="mt-4 text-sm text-destructive">
          {error}
        </p>
      )}
      <div className="mt-6 space-y-3">
        {rows
          .filter((r) =>
            String(r.payload["title"] ?? r.payload["name"] ?? r.payload["label"] ?? r.id)
              .toLowerCase()
              .includes(search.toLowerCase()),
          )
          .map((row, index) => (
            <article
              key={row.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-card p-5 shadow-xs transition-colors hover:border-primary/25"
            >
              <div className="flex min-w-0 flex-1 items-start gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary font-display text-sm font-semibold text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <h2 className="break-words font-semibold text-primary">
                    {row.payload["title"] ?? row.payload["name"] ?? row.payload["label"] ?? row.id}
                  </h2>
                  <p className="mt-1 break-all text-xs text-muted-foreground">
                    {table === "menu_items"
                      ? `${row.payload["path"] || "Dropdown group"}${row.payload["parentId"] ? " · under " + row.payload["parentId"] : ""}`
                      : (row.payload["email"] ?? row.payload["location"] ?? row.id)}
                  </p>
                  <span
                    className={`mt-2 inline-block rounded-full px-2 py-1 text-xs ${row.published ? "bg-primary/8 text-primary" : "bg-secondary text-muted-foreground"}`}
                  >
                    {row.published ? "Published" : "Draft"}
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`Move ${row.id} up`}
                  disabled={index === 0 || ordering.isPending}
                  onClick={() => move(row, -1)}
                >
                  <ArrowUp className="size-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`Move ${row.id} down`}
                  disabled={index === rows.length - 1 || ordering.isPending}
                  onClick={() => move(row, 1)}
                >
                  <ArrowDown className="size-4" />
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setError("");
                    setEditing(structuredClone(row));
                  }}
                >
                  <Pencil className="size-4" />
                  Edit
                </Button>
                {table !== "site_headlines" && (
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`Delete ${row.id}`}
                    disabled={deletion.isPending}
                    onClick={() => {
                      if (confirm("Delete this item? This cannot be undone."))
                        deletion.mutate({ data: { table, id: row.id } });
                    }}
                  >
                    <Trash2 className="size-4" />
                  </Button>
                )}
              </div>
            </article>
          ))}
        {!rows.length && (
          <p className="rounded-2xl border border-dashed p-10 text-center text-muted-foreground">
            No items yet. Add your first one above.
          </p>
        )}
      </div>
      <Dialog
        open={!!editing}
        onOpenChange={(open) => {
          if (!open) setEditing(null);
        }}
      >
        <DialogContent className="max-h-[90dvh] overflow-y-auto rounded-2xl sm:max-w-2xl">
          <DialogTitle className="border-b pb-5 font-display text-xl">
            {editing && rows.some((r) => r.id === editing.id) ? "Edit" : "Add"} {names[table]}
          </DialogTitle>
          {editing && (
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                const row =
                  table === "sectors" && !rows.some((r) => r.id === editing.id)
                    ? { ...editing, id: editing.payload["slug"] }
                    : editing;
                mutation.mutate({ data: { table, row } });
              }}
            >
              {fields[table].map(([key, label, type]) => (
                <label key={key} className="block text-sm font-medium">
                  {label}
                  {type === "destination" ? (
                    <select
                      className={input}
                      value={editing.payload[key] ?? ""}
                      onChange={(e) => update(key, e.target.value)}
                    >
                      <option value="">Dropdown group (no page)</option>
                      {paths.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  ) : type === "parent" ? (
                    <select
                      className={input}
                      value={editing.payload[key] ?? ""}
                      onChange={(e) => update(key, e.target.value)}
                    >
                      <option value="">Top-level item</option>
                      {rows
                        .filter((r) => r.id !== editing.id && !r.payload["parentId"])
                        .map((r) => (
                          <option key={r.id} value={r.id}>
                            {r.payload["label"]}
                          </option>
                        ))}
                    </select>
                  ) : ["lines", "gallery", "textarea"].includes(type) ? (
                    <textarea
                      rows={type === "gallery" ? 5 : 4}
                      className={input}
                      value={
                        Array.isArray(editing.payload[key])
                          ? editing.payload[key].join("\n")
                          : (editing.payload[key] ?? "")
                      }
                      onChange={(e) =>
                        update(
                          key,
                          type === "lines" || type === "gallery"
                            ? e.target.value.split("\n").filter(Boolean)
                            : e.target.value,
                        )
                      }
                    />
                  ) : (
                    <input
                      className={input}
                      type={type === "email" || type === "date" ? type : "text"}
                      readOnly={type === "slug" && rows.some((r) => r.id === editing.id)}
                      value={editing.payload[key] ?? ""}
                      onChange={(e) => update(key, e.target.value)}
                    />
                  )}
                  {(type === "image" || type === "gallery") && (
                    <span className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                      <Upload className="size-4" />
                      <input
                        aria-label={`Upload ${label}`}
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        disabled={uploading}
                        onChange={(e) => upload(e.target.files?.[0], key)}
                      />
                    </span>
                  )}
                </label>
              ))}
              {table === "sectors" && (
                <section className="space-y-3 rounded-xl border p-4">
                  <h3 className="font-semibold">Sector sections</h3>
                  {(editing.payload["blocks"] ?? []).map((block: any, index: number) => (
                    <div key={index} className="space-y-2 border-b pb-3">
                      <label className="block text-sm">
                        Section heading
                        <input
                          className={input}
                          value={block.heading ?? ""}
                          onChange={(e) =>
                            update(
                              "blocks",
                              editing.payload["blocks"].map((b: any, i: number) =>
                                i === index ? { ...b, heading: e.target.value } : b,
                              ),
                            )
                          }
                        />
                      </label>
                      <label className="block text-sm">
                        Section text
                        <textarea
                          className={input}
                          value={block.text ?? ""}
                          onChange={(e) =>
                            update(
                              "blocks",
                              editing.payload["blocks"].map((b: any, i: number) =>
                                i === index ? { ...b, text: e.target.value } : b,
                              ),
                            )
                          }
                        />
                      </label>
                      <label className="block text-sm">
                        Bullet items (one per line)
                        <textarea
                          className={input}
                          value={(block.items ?? []).join("\n")}
                          onChange={(e) =>
                            update(
                              "blocks",
                              editing.payload["blocks"].map((b: any, i: number) =>
                                i === index
                                  ? { ...b, items: e.target.value.split("\n").filter(Boolean) }
                                  : b,
                              ),
                            )
                          }
                        />
                      </label>
                      <Button
                        type="button"
                        variant="ghost"
                        onClick={() =>
                          update(
                            "blocks",
                            editing.payload["blocks"].filter((_: any, i: number) => i !== index),
                          )
                        }
                      >
                        Remove section
                      </Button>
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() =>
                      update("blocks", [
                        ...(editing.payload["blocks"] ?? []),
                        { heading: "", text: "", items: [] },
                      ])
                    }
                  >
                    Add sector section
                  </Button>
                  <h3 className="pt-3 font-semibold">Product photo cards</h3>
                  {(editing.payload["cards"] ?? []).map((card: any, index: number) => (
                    <div key={index} className="space-y-2 border-b pb-3">
                      <label className="block text-sm">
                        Card title
                        <input
                          className={input}
                          value={card.title ?? ""}
                          onChange={(e) =>
                            update(
                              "cards",
                              editing.payload["cards"].map((c: any, i: number) =>
                                i === index ? { ...c, title: e.target.value } : c,
                              ),
                            )
                          }
                        />
                      </label>
                      <label className="block text-sm">
                        Card photo URL
                        <input
                          className={input}
                          value={card.img ?? ""}
                          onChange={(e) =>
                            update(
                              "cards",
                              editing.payload["cards"].map((c: any, i: number) =>
                                i === index ? { ...c, img: e.target.value } : c,
                              ),
                            )
                          }
                        />
                      </label>
                      <Button
                        type="button"
                        variant="ghost"
                        onClick={() =>
                          update(
                            "cards",
                            editing.payload["cards"].filter((_: any, i: number) => i !== index),
                          )
                        }
                      >
                        Remove card
                      </Button>
                    </div>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() =>
                      update("cards", [...(editing.payload["cards"] ?? []), { title: "", img: "" }])
                    }
                  >
                    Add product card
                  </Button>
                </section>
              )}
              <label className="flex items-center gap-3 rounded-xl border bg-secondary/40 p-4 text-sm">
                <input
                  type="checkbox"
                  checked={editing.published}
                  onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
                />
                Publish on website
              </label>
              {error && (
                <p role="alert" className="text-sm text-destructive">
                  {error}
                </p>
              )}
              <div className="flex flex-wrap gap-3 border-t pt-4">
                <Button disabled={mutation.isPending || uploading}>
                  <Save className="size-4" />
                  {mutation.isPending ? "Saving…" : "Save changes"}
                </Button>
                <Button type="button" variant="outline" onClick={() => setEditing(null)}>
                  Cancel
                </Button>
                {uploading && <span className="text-sm">Uploading photo…</span>}
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
export function StaffEditor() {
  const query = useQueryClient();
  const list = useServerFn(listUsers);
  const manage = useServerFn(manageUser);
  const {
    data: users = [],
    isPending,
    error: loadError,
  } = useQuery({ queryKey: ["staff-users"], queryFn: () => list() });
  const [editing, setEditing] = useState<{
    id?: string;
    email: string;
    name: string;
    role: "admin" | "editor";
    password: string;
  } | null>(null);
  const [error, setError] = useState("");
  const mutation = useMutation({
    mutationFn: manage,
    onSuccess: async () => {
      setEditing(null);
      setError("");
      await query.invalidateQueries({ queryKey: ["staff-users"] });
    },
    onError: (e) => setError(e.message),
  });
  return (
    <>
      <div className="flex flex-wrap justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
            Workspace access
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-primary">Staff Users</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Administrators manage staff. Editors manage content only.
          </p>
        </div>
        <Button
          onClick={() => {
            setError("");
            setEditing({ email: "", name: "", role: "editor", password: "" });
          }}
        >
          <Plus className="size-4" />
          Add staff
        </Button>
      </div>
      {(error || loadError) && !editing && (
        <p role="alert" className="mt-4 text-destructive">
          {error || loadError?.message}
        </p>
      )}
      {isPending && <p className="mt-6">Loading staff…</p>}
      <div className="mt-7 space-y-3">
        {users.map((u) => (
          <article
            key={u.id}
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-card p-5 shadow-xs"
          >
            <div className="flex min-w-0 items-center gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-secondary text-primary">
                <Users className="size-5" />
              </span>
              <div className="min-w-0">
                <h2 className="font-semibold text-primary">{u.name}</h2>
                <p className="break-all text-sm text-muted-foreground">{u.email}</p>
                <p className="mt-2 text-xs font-bold uppercase text-accent">{u.role}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  setError("");
                  setEditing({
                    id: u.id,
                    email: u.email,
                    name: u.name,
                    role: u.role === "admin" ? "admin" : "editor",
                    password: "",
                  });
                }}
              >
                Edit
              </Button>
              <Button
                variant="ghost"
                aria-label={`Delete staff ${u.name}`}
                onClick={() => {
                  if (confirm("Delete this staff account permanently?"))
                    mutation.mutate({ data: { action: "delete", id: u.id } });
                }}
              >
                <Trash2 className="size-4" />
              </Button>
            </div>
          </article>
        ))}
      </div>
      <Dialog
        open={!!editing}
        onOpenChange={(open) => {
          if (!open) setEditing(null);
        }}
      >
        <DialogContent>
          <DialogTitle>{editing?.id ? "Edit staff" : "Add staff"}</DialogTitle>
          {editing && (
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                mutation.mutate({
                  data: {
                    action: editing.id ? "update" : "create",
                    ...(editing.id ? { id: editing.id } : { email: editing.email }),
                    name: editing.name,
                    role: editing.role,
                    ...(editing.password ? { password: editing.password } : {}),
                  },
                });
              }}
            >
              <label className="block text-sm font-medium">
                Name
                <input
                  className={input}
                  required
                  value={editing.name}
                  onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                />
              </label>
              <label className="block text-sm font-medium">
                Email
                <input
                  className={input}
                  type="email"
                  required
                  readOnly={!!editing.id}
                  value={editing.email}
                  onChange={(e) => setEditing({ ...editing, email: e.target.value })}
                />
              </label>
              <label className="block text-sm font-medium">
                Role
                <select
                  className={input}
                  value={editing.role}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      role: e.target.value === "admin" ? "admin" : "editor",
                    })
                  }
                >
                  <option value="editor">Editor</option>
                  <option value="admin">Administrator</option>
                </select>
              </label>
              <label className="block text-sm font-medium">
                {editing.id ? "New password (leave empty to keep current)" : "Password"}
                <input
                  className={input}
                  type="password"
                  autoComplete="new-password"
                  minLength={10}
                  required={!editing.id}
                  value={editing.password}
                  onChange={(e) => setEditing({ ...editing, password: e.target.value })}
                />
              </label>
              {error && (
                <p role="alert" className="text-sm text-destructive">
                  {error}
                </p>
              )}
              <Button disabled={mutation.isPending}>
                {mutation.isPending ? "Saving…" : "Save staff"}
              </Button>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
