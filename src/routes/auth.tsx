import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { LockKeyhole, ArrowRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { company } from "@/data/site";
import { Button } from "@/components/ui/button";
export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Staff Login | Sahan Export" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: Login,
});
function Login() {
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return (
    <div className="grid min-h-screen bg-secondary lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-navy-deep p-16 text-primary-foreground lg:flex">
        <Link to="/">
          <img
            src={company.logo}
            alt="Sahan Export"
            className="w-56 rounded-xl bg-background p-3"
          />
        </Link>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-accent">Staff workspace</p>
          <h1 className="mt-5 font-display text-5xl font-bold">
            Your website.
            <br />
            One clear workspace.
          </h1>
          <p className="mt-6 max-w-md text-primary-foreground/70">
            Manage stories, projects, people and the details that make Sahan Export stand out.
          </p>
        </div>
        <p className="text-sm text-primary-foreground/60">
          Authorized staff only · No public registration
        </p>
      </div>
      <div className="flex items-center justify-center p-5">
        <div className="w-full max-w-md rounded-3xl border bg-card p-7 shadow-lg sm:p-10">
          <LockKeyhole className="mb-6 size-10 text-accent" />
          <h2 className="font-display text-3xl font-bold text-primary">Staff login</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Sign in with your staff email and password.
          </p>
          <form
            className="mt-8 space-y-5"
            onSubmit={async (e) => {
              e.preventDefault();
              setBusy(true);
              setError("");
              const form = new FormData(e.currentTarget);
              try {
                const { data, error } = await supabase.auth.signInWithPassword({
                  email: String(form.get("email")),
                  password: String(form.get("password")),
                });
                if (error || !data.user) throw new Error("Incorrect email or password.");
                const { data: roles } = await supabase
                  .from("user_roles")
                  .select("role")
                  .eq("user_id", data.user.id);
                if (!roles?.length) {
                  await supabase.auth.signOut();
                  throw new Error("This account does not have staff access.");
                }
                await navigate({ to: "/admin" });
              } catch (err) {
                setError(err instanceof Error ? err.message : "Unable to sign in");
              } finally {
                setBusy(false);
              }
            }}
          >
            <label className="block text-sm font-semibold">
              Email
              <input
                required
                name="email"
                type="email"
                autoComplete="username"
                className="mt-2 min-h-12 w-full rounded-xl border bg-background px-4"
              />
            </label>
            <label className="block text-sm font-semibold">
              Password
              <input
                required
                name="password"
                type="password"
                autoComplete="current-password"
                className="mt-2 min-h-12 w-full rounded-xl border bg-background px-4"
              />
            </label>
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            <Button disabled={busy || !ready} className="min-h-12 w-full">
              {busy ? "Signing in…" : "Sign in"}
              <ArrowRight className="size-4" />
            </Button>
          </form>
          <Link to="/" className="mt-6 block text-center text-sm text-muted-foreground">
            Back to website
          </Link>
        </div>
      </div>
    </div>
  );
}
