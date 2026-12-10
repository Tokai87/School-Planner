import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { BookHeart, Lock } from "lucide-react";
import { Empty, Field, FormFooter, PageHeader, PageShell, Sheet, SubjectChip, SubjectSelect, subjectMap, useAction, useOpenOnNew } from "@/components/planner/ui";
import { useLang } from "@/hooks/useLang";
import { usePlanner } from "@/hooks/usePlanner";
import { deleteJournal, listJournal, saveJournal, type JournalEntry } from "@/services/journalService";
import { fmtDate, todayKey } from "@/lib/planner";
import { logError } from "@/lib/errors";

const MOODS = [
  { v: 1, e: "😞", en: "Rough", ms: "Teruk" },
  { v: 2, e: "😕", en: "Low", ms: "Kurang baik" },
  { v: 3, e: "😐", en: "Okay", ms: "Biasa" },
  { v: 4, e: "🙂", en: "Good", ms: "Baik" },
  { v: 5, e: "😄", en: "Great", ms: "Hebat" },
];

function EntryForm({ initial, onSaved, onDeleted, onClose }: { initial: JournalEntry | null; onSaved: (e: JournalEntry) => void; onDeleted: (id: string) => void; onClose: () => void }) {
  const { L } = useLang();
  const { data } = usePlanner();
  const { busy, error, run, setError } = useAction();
  const [date, setDate] = useState(initial?.entry_date ?? todayKey());
  const [mood, setMood] = useState<number | null>(initial?.mood ?? null);
  const [title, setTitle] = useState(initial?.title ?? "");
  const [body, setBody] = useState(initial?.body ?? "");
  const [subject, setSubject] = useState(initial?.subject_id ?? "");

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!body.trim()) return setError(L("Write something first.", "Tulis sesuatu dahulu."));
    if (!date) return setError(L("Please choose a date.", "Sila pilih tarikh."));
    void run(async () => onSaved(await saveJournal({ entry_date: date, mood, title: title.trim() || null, body: body.trim(), subject_id: subject || null }, initial?.id)), onClose);
  }
  return (
    <form onSubmit={submit} noValidate>
      <div className="pl-f">
        <span>{L("How was your day?", "Bagaimana hari anda?")}</span>
        <div className="pl-moods" role="radiogroup" aria-label={L("Mood", "Perasaan")}>
          {MOODS.map((m) => (
            <button key={m.v} type="button" role="radio" aria-checked={mood === m.v} aria-pressed={mood === m.v} aria-label={L(m.en, m.ms)} onClick={() => setMood(mood === m.v ? null : m.v)}>{m.e}</button>
          ))}
        </div>
      </div>
      <Field label={L("Title (optional)", "Tajuk (pilihan)")}><input value={title} maxLength={120} onChange={(e) => setTitle(e.target.value)} /></Field>
      <Field label={L("Write here", "Tulis di sini")}><textarea rows={8} maxLength={5000} value={body} onChange={(e) => setBody(e.target.value)} /></Field>
      <Field label={L("Date", "Tarikh")}><input type="date" value={date} max={todayKey()} onChange={(e) => setDate(e.target.value)} /></Field>
      <Field label={L("Subject (optional)", "Subjek (pilihan)")}><SubjectSelect value={subject} onChange={setSubject} subjects={data.subjects} /></Field>
      <FormFooter busy={busy} error={error} onDelete={initial ? () => void run(async () => { await deleteJournal(initial.id); onDeleted(initial.id); }, onClose) : undefined} />
    </form>
  );
}

export default function JournalPage() {
  const { L, lang } = useLang();
  const { data } = usePlanner();
  const [items, setItems] = useState<JournalEntry[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [editing, setEditing] = useState<JournalEntry | "new" | null>(null);
  const [q, setQ] = useState("");
  useOpenOnNew(() => setEditing("new"));
  const subj = useMemo(() => subjectMap(data.subjects), [data.subjects]);

  const load = useCallback(() => {
    setFailed(false);
    listJournal().then(setItems).catch((e) => { logError("journal.list", e); setFailed(true); });
  }, []);
  useEffect(load, [load]);

  const upsert = (e: JournalEntry) => setItems((cur) => [e, ...(cur ?? []).filter((x) => x.id !== e.id)].sort((a, b) => b.entry_date.localeCompare(a.entry_date) || b.created_at.localeCompare(a.created_at)));
  const drop = (id: string) => setItems((cur) => (cur ?? []).filter((x) => x.id !== id));
  const shown = (items ?? []).filter((n) => !q.trim() || `${n.title ?? ""} ${n.body}`.toLowerCase().includes(q.trim().toLowerCase()));

  return (
    <PageShell>
      <PageHeader title={L("Journal", "Jurnal")} sub={L("Your private space", "Ruang peribadi anda")} onAdd={() => setEditing("new")} addLabel={L("New entry", "Entri baharu")} />
      <div className="pl-lock"><Lock size={18} aria-hidden="true" /><span>{L("Only you can read your journal. It is never shown to parents, even if you link one.", "Hanya anda boleh membaca jurnal ini. Ia tidak pernah dipaparkan kepada ibu bapa, walaupun anda memautkan mereka.")}</span></div>

      {items === null && !failed ? (
        <div className="pl-load" role="status" aria-live="polite"><i />{L("Loading…", "Memuatkan…")}</div>
      ) : failed ? (
        <div className="pl-empty"><b>{L("Couldn't load your journal", "Tidak dapat memuatkan jurnal")}</b><div className="ea"><button type="button" className="pl-btn pl-pri" onClick={load}>{L("Try again", "Cuba lagi")}</button></div></div>
      ) : items!.length === 0 ? (
        <Empty icon={BookHeart} title={L("Your journal is empty", "Jurnal anda masih kosong")} text={L("Write about your day, what you learned, or how you feel. No one else will see it.", "Tulis tentang hari anda, apa yang dipelajari atau perasaan anda. Tiada orang lain akan melihatnya.")}>
          <button type="button" className="pl-btn pl-pri" onClick={() => setEditing("new")}>{L("Write the first entry", "Tulis entri pertama")}</button>
        </Empty>
      ) : (
        <>
          <input className="pl-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={L("Search your journal…", "Cari dalam jurnal…")} aria-label={L("Search journal", "Cari jurnal")} />
          {shown.length === 0 && <p className="pl-mut">{L("No entries match your search.", "Tiada entri sepadan dengan carian anda.")}</p>}
          {shown.map((n) => {
            const mood = MOODS.find((m) => m.v === n.mood);
            return (
              <button key={n.id} type="button" className="pl-row nt" onClick={() => setEditing(n)}>
                <span className="pl-ic pl-mood" aria-hidden="true">{mood?.e ?? "📝"}</span>
                <span className="pl-tx">
                  <b>{n.title || n.body.slice(0, 60)}</b>
                  <small>{fmtDate(n.entry_date, lang, { weekday: "short", day: "numeric", month: "short", year: "numeric" })}{mood ? ` · ${L(mood.en, mood.ms)}` : ""}</small>
                  {n.title && <small className="wrap">{n.body}</small>}
                  {n.subject_id && <small><SubjectChip subject={subj.get(n.subject_id)} /></small>}
                </span>
              </button>
            );
          })}
        </>
      )}

      <p className="pl-note">{L("If things feel too heavy, talk to someone you trust or a school counsellor. In Malaysia you can call Talian Kasih 15999 or Befrienders KL 03-7627 2929.", "Kalau perasaan terasa terlalu berat, bercakaplah dengan orang yang anda percayai atau guru kaunseling. Di Malaysia anda boleh hubungi Talian Kasih 15999 atau Befrienders KL 03-7627 2929.")}</p>

      <Sheet open={editing !== null} onClose={() => setEditing(null)} title={editing && editing !== "new" ? L("Edit entry", "Ubah entri") : L("New entry", "Entri baharu")}>
        {editing !== null && <EntryForm initial={editing === "new" ? null : editing} onSaved={upsert} onDeleted={drop} onClose={() => setEditing(null)} />}
      </Sheet>
    </PageShell>
  );
}
