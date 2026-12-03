import { useState, type FormEvent } from "react";
import { FormFooter, useAction } from "@/components/planner/ui";
import { useLang } from "@/hooks/useLang";
import { usePlanner } from "@/hooks/usePlanner";
import { defaultSubjects } from "@/lib/curriculum";
import { subjectIcon, tint } from "@/lib/planner";
import type { Role } from "@/types/database";

/** Tick-list of the standard KSSR / KSSM subjects for a level. Adds only the ticked ones that don't exist yet. */
export default function DefaultSubjects({ level, role, onClose }: { level: string | null | undefined; role: Role; onClose: () => void }) {
  const { L, lang } = useLang();
  const { data, addMany } = usePlanner();
  const { busy, error, run, setError } = useAction();
  const have = new Set(data.subjects.map((s) => s.name.trim().toLowerCase()));
  const nameOf = (d: { ms: string; en: string }) => (lang === "ms" ? d.ms : d.en);
  const list = defaultSubjects(level, role).filter((d) => !have.has(d.ms.toLowerCase()) && !have.has(d.en.toLowerCase()));
  const [on, setOn] = useState<Set<string>>(new Set(list.filter((d) => d.core).map((d) => d.key)));
  const toggle = (k: string) => setOn((s) => { const n = new Set(s); if (n.has(k)) n.delete(k); else n.add(k); return n; });

  function submit(e: FormEvent) {
    e.preventDefault();
    const rows = list.filter((d) => on.has(d.key)).map((d) => ({ name: nameOf(d), teacher: null, color: d.color }));
    if (rows.length === 0) return setError(L("Tick at least one subject.", "Tandakan sekurang-kurangnya satu subjek."));
    void run(() => addMany("subjects", rows), onClose);
  }
  if (list.length === 0) return <p className="pl-mut">{L("All the standard subjects are already added.", "Semua subjek biasa sudah ditambah.")}</p>;
  return (
    <form onSubmit={submit} noValidate>
      <p className="pl-mut" style={{ margin: "0 0 10px" }}>{L("A general guide for your level. Untick what you don't take and edit later.", "Panduan umum untuk tahap anda. Nyahtanda yang tidak diambil dan ubah kemudian.")}</p>
      <div className="pl-dsl">
        {list.map((d) => {
          const Icon = subjectIcon(d.ms);
          return (
            <label key={d.key} className="pl-ds" style={{ background: tint(d.color, 0.1) }}>
              <input type="checkbox" checked={on.has(d.key)} onChange={() => toggle(d.key)} />
              <span className="pl-ic sm" style={{ background: tint(d.color, 0.22), color: d.color }}><Icon size={18} aria-hidden="true" /></span>
              <span>{nameOf(d)}</span>
            </label>
          );
        })}
      </div>
      <FormFooter busy={busy} error={error} saveLabel={L(`Add ${on.size} subjects`, `Tambah ${on.size} subjek`)} />
    </form>
  );
}
