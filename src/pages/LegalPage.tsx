import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { LangToggle } from "@/components/ui/LangToggle";
import { useLang } from "@/hooks/useLang";
import { CONTACT_EMAIL, LAST_UPDATED, PRIVACY, TERMS } from "@/lib/legal";

/** Public Privacy Policy / Terms of Service page (readable while signed out). */
export default function LegalPage({ kind }: { kind: "privacy" | "terms" }) {
  const { L, lang } = useLang();
  const navigate = useNavigate();
  const i = lang === "ms" ? 1 : 0;
  const sections = kind === "privacy" ? PRIVACY : TERMS;
  const title = kind === "privacy" ? L("Privacy Policy", "Dasar Privasi") : L("Terms of Service", "Syarat Perkhidmatan");
  const other = kind === "privacy" ? { to: "/terms", label: L("Terms of Service", "Syarat Perkhidmatan") } : { to: "/privacy", label: L("Privacy Policy", "Dasar Privasi") };

  return (
    <main className="legal">
      <div className="lg-top">
        <button type="button" className="lg-back" aria-label={L("Back", "Kembali")} onClick={() => (window.history.length > 1 ? navigate(-1) : navigate("/"))}>
          <ArrowLeft size={20} aria-hidden="true" />
        </button>
        <LangToggle />
      </div>
      <h1>{title}</h1>
      <p className="lg-date">Rancang+ · {L("Last updated", "Dikemas kini")} {LAST_UPDATED}</p>
      {sections.map((s) => (
        <section key={s.h[0]}>
          <h2>{s.h[i]}</h2>
          {s.p.map((t, k) => <p key={k}>{t[i]}</p>)}
          {s.list && <ul>{s.list.map((t, k) => <li key={k}>{t[i]}</li>)}</ul>}
        </section>
      ))}
      <section>
        <h2>{L("Contact", "Hubungi kami")}</h2>
        <p>{L("Questions or requests about your data:", "Soalan atau permintaan tentang data anda:")} <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
      </section>
      <p className="lg-other"><Link to={other.to}>{other.label}</Link></p>
    </main>
  );
}
