import { Coffee, Lightbulb, Utensils } from "lucide-react";
import { useLang } from "@/hooks/useLang";
import { addDays, fmtDate, hhmm, isoWeekday, nowMinutes, subjectIcon, tint, toKey, toMinutes, WEEKDAYS, type Entry, type Subject } from "@/lib/planner";

/** The Monday-to-Sunday dates of the current week, as YYYY-MM-DD keys indexed by ISO weekday - 1. */
export function weekKeys(): string[] {
  const t = toKey(new Date());
  const mon = addDays(t, -(isoWeekday(new Date()) - 1));
  return WEEKDAYS.map((_, i) => addDays(mon, i));
}

/** Day picker showing weekday + date, like the design: Isn 20 Mei … */
export function WeekChips({ day, onPick, has }: { day: number; onPick: (n: number) => void; has: (n: number) => boolean }) {
  const { L, lang } = useLang();
  const keys = weekKeys();
  const today = isoWeekday(new Date());
  return (
    <div className="pl-wk" role="tablist" aria-label={L("Day of the week", "Hari dalam minggu")}>
      {WEEKDAYS.map((w, i) => (
        <button key={w.n} type="button" role="tab" aria-selected={day === w.n} className={w.n === today ? "td" : undefined} onClick={() => onPick(w.n)}>
          <b>{lang === "ms" ? w.msShort : w.enShort}</b>
          <span>{fmtDate(keys[i], lang)}</span>
          <i style={{ opacity: has(w.n) ? 1 : 0 }} />
        </button>
      ))}
    </div>
  );
}

type Item = { kind: "class"; e: Entry } | { kind: "break"; from: string; to: string; long: boolean };

/** Classes in time order with a Rehat / Makan row inserted into each gap of 10 minutes or more. */
function withBreaks(rows: Entry[]): Item[] {
  const out: Item[] = [];
  rows.forEach((e, i) => {
    const prev = rows[i - 1];
    if (prev) {
      const gap = toMinutes(e.start_time) - toMinutes(prev.end_time);
      if (gap >= 10) out.push({ kind: "break", from: hhmm(prev.end_time), to: hhmm(e.start_time), long: gap >= 40 });
    }
    out.push({ kind: "class", e });
  });
  return out;
}

export default function TimetableBoard({ entries, subjects, day, onPick }: { entries: Entry[]; subjects: Subject[]; day: number; onPick?: (e: Entry) => void }) {
  const { L, lang } = useLang();
  const subj = new Map(subjects.map((s) => [s.id, s]));
  const rows = entries.filter((e) => e.weekday === day).sort((a, b) => a.start_time.localeCompare(b.start_time));
  const key = weekKeys()[day - 1];
  const isToday = day === isoWeekday(new Date());
  const now = nowMinutes();
  const w = WEEKDAYS.find((x) => x.n === day)!;
  const title = `${lang === "ms" ? w.ms : w.en}, ${fmtDate(key, lang, { day: "numeric", month: "long", year: "numeric" })}`;

  return (
    <section className="pl-bd" aria-label={title}>
      <div className="pl-bdh"><span>{L("Time", "Masa")}</span><h2>{title}</h2></div>
      <div className="pl-bdl">
        {withBreaks(rows).map((it, i) => {
          if (it.kind === "break") {
            const Ic = it.long ? Utensils : Coffee;
            return (
              <div key={`b${i}`} className="pl-br">
                <span className="pl-time"><b>{it.from}</b>{it.to}</span>
                <span className="pl-brc"><Ic size={20} aria-hidden="true" /> {it.long ? L("LUNCH BREAK", "MAKAN TENGAH HARI") : L("BREAK", "REHAT")}</span>
              </div>
            );
          }
          const e = it.e;
          const s = subj.get(e.subject_id);
          const c = s?.color ?? "#3B82F6";
          const Icon = subjectIcon(s?.name ?? "");
          const live = isToday && now >= toMinutes(e.start_time) && now < toMinutes(e.end_time);
          const Tag = onPick ? "button" : "div";
          return (
            <div key={e.id} className="pl-bi">
              <span className="pl-time"><b>{hhmm(e.start_time)}</b>{hhmm(e.end_time)}</span>
              <Tag {...(onPick ? { type: "button" as const, onClick: () => onPick(e) } : {})} className="pl-cl" style={{ background: `linear-gradient(90deg, ${tint(c, 0.2)}, ${tint(c, 0.07)})` }}>
                <span className="pl-ic" style={{ background: tint(c, 0.22), color: c }}><Icon size={24} aria-hidden="true" /></span>
                <span className="pl-tx"><b>{s?.name ?? "—"}</b><small>{s?.teacher || " "}</small></span>
                {live ? <span className="pl-now">{L("Now", "Kini")}</span> : e.room ? <span className="pl-tg" style={{ background: tint(c, 0.18), color: c }}>{e.room.toUpperCase()}</span> : null}
              </Tag>
            </div>
          );
        })}
      </div>
    </section>
  );
}

const TIPS: Array<[string, string]> = [
  ["Plan your day, reach your goals.", "Rancang hari anda, capai impian anda."],
  ["Pack your school bag the night before.", "Sediakan beg sekolah pada malam sebelumnya."],
  ["Do the hardest homework first.", "Siapkan kerja sekolah yang paling susah dahulu."],
  ["Short breaks help you focus longer.", "Rehat sebentar membantu anda fokus lebih lama."],
  ["Check tomorrow's timetable before bed.", "Semak jadual esok sebelum tidur."],
  ["Revise a little every day, not all at once.", "Ulang kaji sedikit setiap hari, bukan sekali gus."],
  ["Drink water and get enough sleep.", "Minum air dan tidur yang cukup."],
];
export function DailyTip() {
  const { L } = useLang();
  const [en, ms] = TIPS[(isoWeekday(new Date()) - 1) % TIPS.length];
  return (
    <div className="pl-tip">
      <span className="pl-tipi"><Lightbulb size={20} aria-hidden="true" /></span>
      <div><b>{L("Daily Tip", "Tip Harian")}</b><small>{L(en, ms)}</small></div>
    </div>
  );
}
