import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent } from "react";

import { useContent } from "@/content/contentStore";
import { defaultContent } from "@/content/defaultContent";
import type {
  Certification,
  Experience,
  PortfolioContent,
  Skill,
} from "@/types";
import { Button } from "@/ui/button";
import { Card } from "@/ui/card";
import { Container } from "@/ui/container";
import { ErrorBoundary } from "@/ui/error-boundary/ErrorBoundary";
import { Input } from "@/ui/input";
import { Section } from "@/ui/section";
import { Seo } from "@/layout/seo";
import { Textarea } from "@/ui/textarea";

type AuthState = "loading" | "authed" | "anon";

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

async function apiJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
  });
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok) {
    const message = (data as { error?: string }).error || `Request failed (${res.status})`;
    throw new Error(message);
  }
  return data;
}

function getCookie(name: string): string {
  if (typeof document === "undefined") return "";
  const match = document.cookie.match(new RegExp(`(^|;\\s*)${name}=([^;]*)`));
  const value = match?.[2];
  return value ? decodeURIComponent(value) : "";
}

/* -------------------------------------------------------------
   Shared field primitives
   ------------------------------------------------------------- */

function Field({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <label style={{ display: "grid", gap: 8 }}>
      <span className="meta-label" style={{ color: "var(--ui-ink-3)" }}>{label}</span>
      <Input value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

function TextField({ label, value, onChange, rows }: { label: string; value: string; onChange: (v: string) => void; rows?: number }) {
  return (
    <label style={{ display: "grid", gap: 8 }}>
      <span className="meta-label" style={{ color: "var(--ui-ink-3)" }}>{label}</span>
      <Textarea value={value} onChange={(e) => onChange(e.target.value)} rows={rows ?? 4} />
    </label>
  );
}

const sectionTitleStyle = {
  margin: 0,
  fontFamily: "var(--ui-font-display)",
  fontSize: "var(--ui-t-headline-3)",
  lineHeight: "1.3",
  color: "var(--ui-ink)",
} as const;

const sectionHeaderRow = {
  display: "flex",
  justifyContent: "space-between",
  gap: "var(--ui-s-3)",
  alignItems: "center",
  flexWrap: "wrap",
  marginBottom: "var(--ui-s-4)",
} as const;

const grid2 = {
  display: "grid",
  gap: "var(--ui-s-4)",
  gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
} as const;

const rowGrid = {
  display: "grid",
  gap: "var(--ui-sp-3)",
  gridTemplateColumns: "minmax(0,0.8fr) minmax(0,0.8fr) minmax(0,1.6fr) auto",
  alignItems: "center",
} as const;

/* -------------------------------------------------------------
   Auth form (shown when not authenticated)
   ------------------------------------------------------------- */

function AuthForm({
  password,
  setPassword,
  busy,
  status,
  onLogin,
}: {
  password: string;
  setPassword: (v: string) => void;
  busy: boolean;
  status: string;
  onLogin: (e: FormEvent) => Promise<void>;
}) {
  return (
    <>
      <Seo title="Config" description="Private portfolio config." path="/config" />
      <Section surface="white">
        <Container>
          <div style={{ maxWidth: 480, paddingTop: "clamp(2rem, 5vw, 4rem)" }}>
            <p className="meta-label" style={{ margin: 0, color: "var(--ui-link)" }}>Private</p>
            <h1 style={{ margin: "var(--ui-s-4) 0 0", fontFamily: "var(--ui-font-display)", fontSize: "var(--ui-t-display-2)", lineHeight: "var(--ui-t-display-2-lh)", color: "var(--ui-ink)" }}>
              Portfolio config
            </h1>
            <p style={{ marginTop: "var(--ui-s-3)", color: "var(--ui-ink-2)", fontSize: "var(--ui-t-body-2)" }}>
              Sign in to edit your portfolio content. This area is protected by a server-side session.
            </p>
            <form
              onSubmit={onLogin}
              style={{ marginTop: "var(--ui-s-6)", display: "grid", gap: "var(--ui-s-4)" }}
            >
              <label style={{ display: "grid", gap: 8 }}>
                <span className="meta-label" style={{ color: "var(--ui-ink-3)" }}>Password</span>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                  placeholder="Admin password"
                />
              </label>
              <div style={{ display: "flex", gap: "var(--ui-sp-3)", alignItems: "center", flexWrap: "wrap" }}>
                <Button type="submit" variant="solid" disabled={busy}>
                  {busy ? "Signing in..." : "Sign in"}
                </Button>
                {status ? <span style={{ color: "var(--ui-ink-2)", fontSize: "var(--ui-t-caption)" }}>{status}</span> : null}
              </div>
            </form>
          </div>
        </Container>
      </Section>
    </>
  );
}

/* -------------------------------------------------------------
   Profile & site section
   ------------------------------------------------------------- */

function ProfileSection({
  draft,
  setDraft,
}: {
  draft: PortfolioContent;
  setDraft: (next: PortfolioContent) => void;
}) {
  const roleText = useMemo(() => draft.profile.roles.join(", "), [draft.profile.roles]);
  return (
    <Card variant="boxed" padding="md">
      <h2 style={sectionTitleStyle}>Profile & site</h2>
      <div style={grid2}>
        <Field
          label="Name"
          value={draft.profile.name}
          onChange={(v) =>
            setDraft({
              ...draft,
              profile: { ...draft.profile, name: v },
              site: { ...draft.site, name: v },
            })
          }
        />
        <Field
          label="Full name"
          value={draft.profile.fullName}
          onChange={(v) => setDraft({ ...draft, profile: { ...draft.profile, fullName: v } })}
        />
        <Field
          label="Email"
          value={draft.profile.email}
          onChange={(v) =>
            setDraft({
              ...draft,
              profile: { ...draft.profile, email: v },
              site: { ...draft.site, email: v },
            })
          }
        />
        <Field
          label="Location"
          value={draft.profile.location}
          onChange={(v) =>
            setDraft({
              ...draft,
              profile: { ...draft.profile, location: v },
              site: { ...draft.site, location: v },
            })
          }
        />
        <Field
          label="Locality (footer)"
          value={draft.site.locality}
          onChange={(v) => setDraft({ ...draft, site: { ...draft.site, locality: v } })}
        />
        <Field
          label="Degree"
          value={draft.profile.degree}
          onChange={(v) => setDraft({ ...draft, profile: { ...draft.profile, degree: v } })}
        />
        <Field
          label="Roles (comma separated)"
          value={roleText}
          onChange={(v) => {
            const roles = v.split(",").map((s) => s.trim()).filter(Boolean);
            setDraft({
              ...draft,
              profile: { ...draft.profile, roles: roles.length ? roles : draft.profile.roles },
              site: { ...draft.site, roles: roles.length ? roles : draft.site.roles },
            });
          }}
        />
        <Field
          label="Site URL"
          value={draft.site.url}
          onChange={(v) => setDraft({ ...draft, site: { ...draft.site, url: v } })}
        />
      </div>
      <div style={{ marginTop: "var(--ui-s-4)", display: "grid", gap: "var(--ui-s-4)" }}>
        <TextField
          label="Tagline"
          value={draft.profile.tagline}
          onChange={(v) => setDraft({ ...draft, profile: { ...draft.profile, tagline: v } })}
          rows={3}
        />
        <TextField
          label="Bio (one paragraph per line)"
          value={draft.profile.bio.join("\n\n")}
          onChange={(v) =>
            setDraft({
              ...draft,
              profile: {
                ...draft.profile,
                bio: v.split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean),
              },
            })
          }
          rows={8}
        />
      </div>
    </Card>
  );
}

/* -------------------------------------------------------------
   Social links section
   ------------------------------------------------------------- */

function updateArrayItem<T>(arr: T[], index: number, value: T): T[] {
  const next = arr.slice();
  next[index] = value;
  return next;
}

function SocialsSection({
  draft,
  setDraft,
}: {
  draft: PortfolioContent;
  setDraft: (next: PortfolioContent) => void;
}) {
  function addSocial() {
    setDraft({
      ...draft,
      socials: [
        ...draft.socials,
        { id: crypto.randomUUID(), platform: "link", label: "New link", url: "https://" },
      ],
    });
  }

  return (
    <Card variant="boxed" padding="md">
      <div style={sectionHeaderRow}>
        <h2 style={sectionTitleStyle}>Social links</h2>
        <Button variant="outline" size="sm" onClick={addSocial}>
          Add link
        </Button>
      </div>
      <div style={{ display: "grid", gap: "var(--ui-s-3)" }}>
        {draft.socials.map((s, i) => (
          <div key={s.id} style={rowGrid}>
            <Input
              value={s.label}
              placeholder="Label"
              onChange={(e) =>
                setDraft({
                  ...draft,
                  socials: updateArrayItem(draft.socials, i, { ...s, label: e.target.value }),
                })
              }
            />
            <Input
              value={s.platform}
              placeholder="Platform (github/linkedin/...)"
              onChange={(e) =>
                setDraft({
                  ...draft,
                  socials: updateArrayItem(draft.socials, i, { ...s, platform: e.target.value }),
                })
              }
            />
            <Input
              value={s.url}
              placeholder="https://..."
              onChange={(e) =>
                setDraft({
                  ...draft,
                  socials: updateArrayItem(draft.socials, i, { ...s, url: e.target.value }),
                })
              }
            />
            <Button variant="ghost" size="sm" onClick={() => setDraft({ ...draft, socials: draft.socials.filter((_, idx) => idx !== i) })}>
              Remove
            </Button>
          </div>
        ))}
      </div>
    </Card>
  );
}

/* -------------------------------------------------------------
   Skills section
   ------------------------------------------------------------- */

function SkillsSection({
  draft,
  setDraft,
}: {
  draft: PortfolioContent;
  setDraft: (next: PortfolioContent) => void;
}) {
  function addSkill() {
    setDraft({
      ...draft,
      skills: [...draft.skills, { id: crypto.randomUUID(), name: "New skill", group: "tool" }],
    });
  }

  return (
    <Card variant="boxed" padding="md">
      <div style={sectionHeaderRow}>
        <h2 style={sectionTitleStyle}>Skills / technologies</h2>
        <Button variant="outline" size="sm" onClick={addSkill}>
          Add skill
        </Button>
      </div>
      <div style={{ display: "grid", gap: "var(--ui-s-3)" }}>
        {draft.skills.map((s, i) => (
          <div key={s.id} style={{ display: "grid", gap: "var(--ui-sp-3)", gridTemplateColumns: "minmax(0,1.2fr) minmax(0,1fr) minmax(0,1.6fr) auto", alignItems: "center" }}>
            <Input
              value={s.name}
              placeholder="Name"
              onChange={(e) =>
                setDraft({
                  ...draft,
                  skills: updateArrayItem(draft.skills, i, { ...s, name: e.target.value }),
                })
              }
            />
            <Input
              value={s.group || ""}
              placeholder="Group (language/frontend/backend/database/tool/ai)"
              onChange={(e) => {
                const group = e.target.value.trim();
                const next: Skill = {
                  ...s,
                  name: s.name,
                  ...(group ? { group } : {}),
                  ...(s.note ? { note: s.note } : {}),
                };
                setDraft({
                  ...draft,
                  skills: updateArrayItem(draft.skills, i, next),
                });
              }}
            />
            <Input
              value={s.note || ""}
              placeholder="Note (optional)"
              onChange={(e) => {
                const note = e.target.value;
                const next: Skill = {
                  ...s,
                  name: s.name,
                  ...(s.group ? { group: s.group } : {}),
                  ...(note ? { note } : {}),
                };
                setDraft({
                  ...draft,
                  skills: updateArrayItem(draft.skills, i, next),
                });
              }}
            />
            <Button variant="ghost" size="sm" onClick={() => setDraft({ ...draft, skills: draft.skills.filter((_, idx) => idx !== i) })}>
              Remove
            </Button>
          </div>
        ))}
      </div>
    </Card>
  );
}

/* -------------------------------------------------------------
   Experience section
   ------------------------------------------------------------- */

function updateExperience(draft: PortfolioContent, index: number, value: Experience): PortfolioContent {
  const experiences = draft.experiences.slice();
  experiences[index] = value;
  return { ...draft, experiences };
}

function ExperienceSection({
  draft,
  setDraft,
}: {
  draft: PortfolioContent;
  setDraft: (next: PortfolioContent) => void;
}) {
  function addWork() {
    setDraft({
      ...draft,
      experiences: [
        { id: crypto.randomUUID(), kind: "work", role: "Role", organization: "Company", period: "", location: "" },
        ...draft.experiences,
      ],
    });
  }

  function addEducation() {
    setDraft({
      ...draft,
      experiences: [
        ...draft.experiences,
        { id: crypto.randomUUID(), kind: "education", degree: "Degree", institution: "Institution", period: "", location: "" },
      ],
    });
  }

  return (
    <Card variant="boxed" padding="md">
      <div style={sectionHeaderRow}>
        <h2 style={sectionTitleStyle}>Experience & education</h2>
        <div style={{ display: "flex", gap: "var(--ui-sp-2)", flexWrap: "wrap" }}>
          <Button variant="outline" size="sm" onClick={addWork}>
            Add work
          </Button>
          <Button variant="outline" size="sm" onClick={addEducation}>
            Add education
          </Button>
        </div>
      </div>
      <div style={{ display: "grid", gap: "var(--ui-s-4)" }}>
        {draft.experiences.map((exp, i) => (
          <div key={exp.id} style={{ borderTop: "1px solid var(--ui-line)", paddingTop: "var(--ui-s-3)", display: "grid", gap: "var(--ui-sp-3)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: "var(--ui-sp-3)", alignItems: "center" }}>
              <span className="meta-label" style={{ color: "var(--ui-ink-3)" }}>{exp.kind}</span>
              <Button variant="ghost" size="sm" onClick={() => setDraft({ ...draft, experiences: draft.experiences.filter((_, idx) => idx !== i) })}>
                Remove
              </Button>
            </div>
            {exp.kind === "work" ? (
              <div style={grid2}>
                <Field label="Role" value={exp.role} onChange={(v) => setDraft(updateExperience(draft, i, { ...exp, role: v }))} />
                <Field label="Organization" value={exp.organization} onChange={(v) => setDraft(updateExperience(draft, i, { ...exp, organization: v }))} />
                <Field label="Period" value={exp.period || ""} onChange={(v) => setDraft(updateExperience(draft, i, { ...exp, period: v }))} />
                <Field label="Location" value={exp.location || ""} onChange={(v) => setDraft(updateExperience(draft, i, { ...exp, location: v }))} />
              </div>
            ) : (
              <div style={grid2}>
                <Field label="Degree" value={exp.degree} onChange={(v) => setDraft(updateExperience(draft, i, { ...exp, degree: v }))} />
                <Field label="Institution" value={exp.institution} onChange={(v) => setDraft(updateExperience(draft, i, { ...exp, institution: v }))} />
                <Field label="Period" value={exp.period || ""} onChange={(v) => setDraft(updateExperience(draft, i, { ...exp, period: v }))} />
                <Field label="Location" value={exp.location || ""} onChange={(v) => setDraft(updateExperience(draft, i, { ...exp, location: v }))} />
              </div>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}

/* -------------------------------------------------------------
   Certifications section
   ------------------------------------------------------------- */

function updateCert(draft: PortfolioContent, index: number, value: Certification): PortfolioContent {
  const certifications = draft.certifications.slice();
  certifications[index] = value;
  return { ...draft, certifications };
}

function CertificationsSection({
  draft,
  setDraft,
}: {
  draft: PortfolioContent;
  setDraft: (next: PortfolioContent) => void;
}) {
  function addCert() {
    setDraft({
      ...draft,
      certifications: [...draft.certifications, { id: crypto.randomUUID(), title: "New certification", issuer: "" }],
    });
  }

  return (
    <Card variant="boxed" padding="md">
      <div style={sectionHeaderRow}>
        <h2 style={sectionTitleStyle}>Certifications</h2>
        <Button variant="outline" size="sm" onClick={addCert}>
          Add certification
        </Button>
      </div>
      <div style={{ display: "grid", gap: "var(--ui-s-4)" }}>
        {draft.certifications.map((cert, i) => (
          <div key={cert.id} style={{ borderTop: "1px solid var(--ui-line)", paddingTop: "var(--ui-s-3)", display: "grid", gap: "var(--ui-sp-3)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: "var(--ui-sp-3)", alignItems: "center" }}>
              <span className="meta-label" style={{ color: "var(--ui-ink-3)" }}>Certificate {i + 1}</span>
              <Button variant="ghost" size="sm" onClick={() => setDraft({ ...draft, certifications: draft.certifications.filter((_, idx) => idx !== i) })}>
                Remove
              </Button>
            </div>
            <div style={grid2}>
              <Field label="Title" value={cert.title} onChange={(v) => setDraft(updateCert(draft, i, { ...cert, title: v }))} />
              <Field
                label="Issuer"
                value={cert.issuer || ""}
                onChange={(v) => {
                  const next = { ...cert };
                  if (v) next.issuer = v; else delete next.issuer;
                  setDraft(updateCert(draft, i, next));
                }}
              />
              <Field
                label="Date (optional)"
                value={cert.date || ""}
                onChange={(v) => {
                  const next = { ...cert };
                  if (v) next.date = v; else delete next.date;
                  setDraft(updateCert(draft, i, next));
                }}
              />
              <Field
                label="Credential URL (optional)"
                value={cert.credentialUrl || ""}
                onChange={(v) => {
                  const next = { ...cert };
                  if (v) next.credentialUrl = v; else delete next.credentialUrl;
                  setDraft(updateCert(draft, i, next));
                }}
              />
              <Field
                label="Image URL/path"
                value={cert.media?.src || ""}
                onChange={(v) =>
                  setDraft(
                    updateCert(draft, i, { ...cert, media: { src: v, alt: cert.media?.alt || cert.title, kind: "certificate" } })
                  )
                }
              />
              <Field
                label="Image alt text"
                value={cert.media?.alt || ""}
                onChange={(v) =>
                  setDraft(
                    updateCert(draft, i, { ...cert, media: { src: cert.media?.src || "", alt: v, kind: "certificate" } })
                  )
                }
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

/* -------------------------------------------------------------
   Config page (orchestrator)
   ------------------------------------------------------------- */

export default function ConfigPage() {
  const { content, refresh, parseErrors } = useContent();
  const [auth, setAuth] = useState<AuthState>("loading");
  const [password, setPassword] = useState("");
  const [csrfToken, setCsrfToken] = useState<string>("");
  const [draft, setDraft] = useState<PortfolioContent>(() => clone(content));
  const [status, setStatus] = useState<string>("");
  const [busy, setBusy] = useState(false);
  const initialized = useRef(false);

  // Only seed the draft from content on first mount. When remote content
  // loads later, do NOT overwrite unsaved edits.
  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true;
      setDraft(clone(content));
    }
  }, [content]);

  // Warn before navigating away with unsaved changes.
  const unsaved = useMemo(
    () => JSON.stringify(draft) !== JSON.stringify(content),
    [draft, content]
  );

  useEffect(() => {
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      if (unsaved) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [unsaved]);

  useEffect(() => {
    void (async () => {
      try {
        const me = await apiJson<{ authenticated: boolean }>("/api/me");
        setAuth(me.authenticated ? "authed" : "anon");
        // Restore CSRF token from cookie for state-changing requests.
        const token = getCookie("yk_csrf");
        if (token) setCsrfToken(token);
      } catch {
        setAuth("anon");
      }
    })();
  }, []);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setStatus("");
    try {
      await apiJson("/api/login", { method: "POST", body: JSON.stringify({ password }) });
      setPassword("");
      setAuth("authed");
      // The login endpoint sets the yk_csrf cookie (no HttpOnly) — read it for subsequent requests.
      const token = getCookie("yk_csrf");
      if (token) setCsrfToken(token);
      setStatus("Logged in.");
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Login failed");
    } finally {
      setBusy(false);
    }
  }

  async function handleLogout() {
    setBusy(true);
    try {
      await apiJson("/api/logout", {
        method: "POST",
        body: "{}",
        headers: { "X-XSRF-TOKEN": csrfToken },
      });
      setCsrfToken("");
      setAuth("anon");
      setStatus("Logged out.");
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Logout failed");
    } finally {
      setBusy(false);
    }
  }

  async function handleSave() {
    setBusy(true);
    setStatus("");
    try {
      await apiJson("/api/content", {
        method: "PUT",
        body: JSON.stringify(draft),
        headers: { "X-XSRF-TOKEN": csrfToken },
      });
      await refresh();
      setStatus("Saved. Your live portfolio is updated.");
    } catch (err) {
      setStatus(err instanceof Error ? err.message : "Save failed");
    } finally {
      setBusy(false);
    }
  }

  function resetToDefaults() {
    setDraft(clone(defaultContent));
    setStatus("Reset to defaults (not saved yet).");
  }

  const errorFallback = useCallback(
    (error: Error, reset: () => void) => (
      <Card variant="boxed" padding="md">
        <h2 style={sectionTitleStyle}>Section error</h2>
        <p style={{ color: "var(--ui-ink-2)", fontSize: "var(--ui-t-body-2)" }}>
          {error.message}
        </p>
        <Button variant="solid" onClick={reset}>
          Try again
        </Button>
      </Card>
    ),
    []
  );

  if (auth === "loading") {
    return (
      <Section surface="white">
        <Container>
          <p style={{ color: "var(--ui-ink-2)" }}>Loading...</p>
        </Container>
      </Section>
    );
  }

  if (auth === "anon") {
    return (
      <AuthForm
        password={password}
        setPassword={setPassword}
        busy={busy}
        status={status}
        onLogin={handleLogin}
      />
    );
  }

  return (
    <>
      <Seo title="Config" description="Private portfolio config." path="/config" />
      <Section surface="white">
        <Container>
          <div style={{ paddingTop: "clamp(1.5rem, 4vw, 3rem)", display: "grid", gap: "var(--ui-s-6)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: "var(--ui-s-4)", alignItems: "flex-start", flexWrap: "wrap" }}>
              <div>
                <p className="meta-label" style={{ margin: 0, color: "var(--ui-link)" }}>Private</p>
                <h1 style={{ margin: "var(--ui-s-3) 0 0", fontFamily: "var(--ui-font-display)", fontSize: "var(--ui-t-display-2)", lineHeight: "var(--ui-t-display-2-lh)", color: "var(--ui-ink)" }}>
                  Portfolio config
                </h1>
                <p style={{ marginTop: "var(--ui-s-2)", color: "var(--ui-ink-2)", fontSize: "var(--ui-t-body-2)" }}>
                  Edit your live portfolio content. Changes save to Vercel Blob and show up on the site.
                </p>
              </div>
              <div style={{ display: "flex", gap: "var(--ui-sp-3)", flexWrap: "wrap" }}>
                <Button variant="outline" onClick={resetToDefaults} disabled={busy}>
                  Reset to defaults
                </Button>
                <Button variant="ghost" onClick={() => { void handleLogout(); }} disabled={busy}>
                  Log out
                </Button>
                <Button variant="solid" onClick={() => { void handleSave(); }} disabled={busy}>
                  {busy ? "Saving..." : "Save changes"}
                </Button>
              </div>
            </div>
            {status ? <p style={{ margin: 0, color: "var(--ui-ink-2)", fontSize: "var(--ui-t-body-3)" }}>{status}</p> : null}
            {parseErrors.length > 0 ? (
              <p style={{ margin: 0, color: "var(--ui-ink-2)", fontSize: "var(--ui-t-body-3)", fontStyle: "italic" }}>
                Remote content parse notes: {parseErrors.join("; ")}
              </p>
            ) : null}

            <ErrorBoundary fallback={errorFallback}>
              <ProfileSection draft={draft} setDraft={setDraft} />
            </ErrorBoundary>
            <ErrorBoundary fallback={errorFallback}>
              <SocialsSection draft={draft} setDraft={setDraft} />
            </ErrorBoundary>
            <ErrorBoundary fallback={errorFallback}>
              <SkillsSection draft={draft} setDraft={setDraft} />
            </ErrorBoundary>
            <ErrorBoundary fallback={errorFallback}>
              <ExperienceSection draft={draft} setDraft={setDraft} />
            </ErrorBoundary>
            <ErrorBoundary fallback={errorFallback}>
              <CertificationsSection draft={draft} setDraft={setDraft} />
            </ErrorBoundary>

            <div style={{ display: "flex", gap: "var(--ui-sp-3)", flexWrap: "wrap", alignItems: "center" }}>
              <Button variant="solid" onClick={() => { void handleSave(); }} disabled={busy}>
                {busy ? "Saving..." : "Save changes"}
              </Button>
              {status ? <span style={{ color: "var(--ui-ink-2)", fontSize: "var(--ui-t-body-3)" }}>{status}</span> : null}
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
