import { Mail, Phone } from "lucide-react";
import { useSiteContent } from "./ContentProvider";

const tel = (p: string) => `tel:${p.replace(/[^+\d]/g, "")}`;
const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

export function TeamSection({
  eyebrow = "Direct Contacts",
  title = "Our Team",
  subtitle = "Speak directly with our Istanbul export, procurement, and sales specialists.",
  mutedBg = true,
}: {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  mutedBg?: boolean;
}) {
  const staff = useSiteContent().team_members.map(r => r.payload) as {name:string;role:string;email:string;phones:string[]}[];
  return (
    <section className={mutedBg ? "border-t bg-secondary/60 py-20 md:py-24" : "border-t bg-background py-20 md:py-24"}>
      <div className="mx-auto max-w-7xl px-4">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-primary md:text-4xl">{title}</h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">{subtitle}</p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {staff.map((p) => {
            const isLead = p.role.toLowerCase().includes("director");
            return (
              <div
                key={p.email}
                className="group flex flex-col justify-between rounded-2xl border bg-card p-6 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-accent/60 hover:shadow-lg"
              >
                <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                  <div
                    className={`flex size-12 shrink-0 items-center justify-center rounded-xl font-display text-sm font-extrabold shadow-xs ${
                      isLead ? "bg-accent text-accent-foreground" : "bg-primary text-primary-foreground"
                    }`}
                  >
                    {initials(p.name)}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-extrabold text-primary">{p.name}</h3>
                    <p className="mt-0.5 text-xs font-semibold text-muted-foreground">{p.role || "Export & Operations"}</p>
                  </div>
                </div>

                <div className="mt-5 space-y-2 border-t pt-4">
                  <a
                    href={`mailto:${p.email}`}
                    className="flex min-h-11 min-w-0 items-center gap-2.5 rounded-lg bg-secondary/50 px-3 py-2 text-sm font-medium text-foreground transition hover:bg-accent/15 hover:text-primary"
                  >
                    <Mail className="size-4 shrink-0 text-accent" />
                    <span className="min-w-0 break-all">{p.email}</span>
                  </a>
                  {p.phones.map((ph) => (
                    <a
                      key={ph}
                      href={tel(ph)}
                      className="flex min-h-11 items-center gap-2.5 rounded-lg px-3 py-1.5 text-sm text-muted-foreground transition hover:bg-secondary/60 hover:text-primary"
                    >
                      <Phone className="size-4 shrink-0 text-accent" />
                      <span>GSM: {ph}</span>
                    </a>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}