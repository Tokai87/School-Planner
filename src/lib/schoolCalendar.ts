/**
 * Malaysian school calendar (KPM) + public holidays, bundled with the app (no database).
 *
 * Sources: KPM academic calendar 2027 (Kumpulan A / B) and the federal "Jadual Hari Kelepasan Am" 2027,
 * as published by education/holiday sites in Dec 2026. These dates can change (e.g. Hari Raya follows
 * moon sighting, KPM may announce extra holidays), so the UI always says to check official announcements.
 * Update this file once a year (add the next year's rows, drop the old ones).
 */
export type Group = "A" | "B";
export type Kind = "school" | "public" | "key";

export interface StateInfo { code: string; ms: string; en: string; group: Group }

/** Kumpulan A: Kedah, Kelantan, Terengganu. Everyone else is Kumpulan B. */
export const STATES: StateInfo[] = [
  { code: "JHR", ms: "Johor", en: "Johor", group: "B" },
  { code: "KDH", ms: "Kedah", en: "Kedah", group: "A" },
  { code: "KTN", ms: "Kelantan", en: "Kelantan", group: "A" },
  { code: "MLK", ms: "Melaka", en: "Melaka", group: "B" },
  { code: "NSN", ms: "Negeri Sembilan", en: "Negeri Sembilan", group: "B" },
  { code: "PHG", ms: "Pahang", en: "Pahang", group: "B" },
  { code: "PNG", ms: "Pulau Pinang", en: "Penang", group: "B" },
  { code: "PRK", ms: "Perak", en: "Perak", group: "B" },
  { code: "PLS", ms: "Perlis", en: "Perlis", group: "B" },
  { code: "SBH", ms: "Sabah", en: "Sabah", group: "B" },
  { code: "SWK", ms: "Sarawak", en: "Sarawak", group: "B" },
  { code: "SGR", ms: "Selangor", en: "Selangor", group: "B" },
  { code: "TRG", ms: "Terengganu", en: "Terengganu", group: "A" },
  { code: "KUL", ms: "W.P. Kuala Lumpur", en: "W.P. Kuala Lumpur", group: "B" },
  { code: "LBN", ms: "W.P. Labuan", en: "W.P. Labuan", group: "B" },
  { code: "PJY", ms: "W.P. Putrajaya", en: "W.P. Putrajaya", group: "B" },
];

export function stateByCode(code: string | null): StateInfo | undefined {
  return STATES.find((s) => s.code === code);
}

export const CALENDAR_NOTE = {
  en: "Dates follow the KPM calendar and the federal public holiday schedule. They can change, so check official announcements.",
  ms: "Tarikh mengikut takwim KPM dan jadual hari kelepasan am persekutuan. Ia boleh berubah, sila semak pengumuman rasmi.",
};

interface Row {
  kind: Kind;
  ms: string;
  en: string;
  from: string; // YYYY-MM-DD
  to?: string; // inclusive; omit for a single day
  group?: Group; // school holidays that differ between Kumpulan A and B
  only?: string[]; // state codes this applies to (omit = all)
  except?: string[]; // state codes this does NOT apply to
}

const ROWS: Row[] = [
  // ---- end of 2026 ----
  { kind: "key", ms: "Hari terakhir persekolahan 2026", en: "Last school day of 2026", from: "2026-12-03", group: "A" },
  { kind: "key", ms: "Hari terakhir persekolahan 2026", en: "Last school day of 2026", from: "2026-12-04", group: "B" },
  { kind: "school", ms: "Cuti akhir persekolahan 2026", en: "End-of-year school holiday 2026", from: "2026-12-04", to: "2026-12-31", group: "A" },
  { kind: "school", ms: "Cuti akhir persekolahan 2026", en: "End-of-year school holiday 2026", from: "2026-12-05", to: "2026-12-31", group: "B" },
  { kind: "public", ms: "Hari Krismas", en: "Christmas Day", from: "2026-12-25" },

  // ---- 2027 school year ----
  { kind: "key", ms: "Sesi persekolahan 2027 bermula", en: "2027 school session begins", from: "2027-01-04" },
  { kind: "school", ms: "Cuti tambahan Tahun Baharu Cina", en: "Extra Chinese New Year school holiday", from: "2027-02-09", to: "2027-02-11", group: "A" },
  { kind: "school", ms: "Cuti tambahan Tahun Baharu Cina", en: "Extra Chinese New Year school holiday", from: "2027-02-08", group: "A", only: ["KTN", "TRG"] },
  { kind: "school", ms: "Cuti tambahan Tahun Baharu Cina", en: "Extra Chinese New Year school holiday", from: "2027-02-05", group: "B" },
  { kind: "school", ms: "Cuti tambahan Tahun Baharu Cina", en: "Extra Chinese New Year school holiday", from: "2027-02-09", to: "2027-02-12", group: "B" },
  { kind: "school", ms: "Cuti Penggal 1", en: "Term 1 break", from: "2027-03-05", to: "2027-03-13", group: "A" },
  { kind: "school", ms: "Cuti Penggal 1", en: "Term 1 break", from: "2027-03-06", to: "2027-03-14", group: "B" },
  { kind: "school", ms: "Cuti Pertengahan Tahun", en: "Mid-year school holiday", from: "2027-05-21", to: "2027-06-05", group: "A" },
  { kind: "school", ms: "Cuti Pertengahan Tahun", en: "Mid-year school holiday", from: "2027-05-22", to: "2027-06-06", group: "B" },
  { kind: "school", ms: "Cuti Penggal 2", en: "Term 2 break", from: "2027-08-27", to: "2027-09-04", group: "A" },
  { kind: "school", ms: "Cuti Penggal 2", en: "Term 2 break", from: "2027-08-28", to: "2027-09-05", group: "B" },
  { kind: "key", ms: "Hari terakhir persekolahan 2027", en: "Last school day of 2027", from: "2027-12-02", group: "A" },
  { kind: "key", ms: "Hari terakhir persekolahan 2027", en: "Last school day of 2027", from: "2027-12-03", group: "B" },
  { kind: "school", ms: "Cuti akhir persekolahan 2027", en: "End-of-year school holiday 2027", from: "2027-12-03", to: "2027-12-31", group: "A" },
  { kind: "school", ms: "Cuti akhir persekolahan 2027", en: "End-of-year school holiday 2027", from: "2027-12-04", to: "2027-12-31", group: "B" },
  { kind: "key", ms: "Hari Guru", en: "Teachers' Day", from: "2027-05-16" },

  // ---- federal public holidays 2027 ----
  { kind: "public", ms: "Tahun Baharu", en: "New Year's Day", from: "2027-01-01", except: ["JHR", "KDH", "KTN", "PLS", "TRG"] },
  { kind: "public", ms: "Tahun Baharu Cina", en: "Chinese New Year", from: "2027-02-06", to: "2027-02-07" },
  { kind: "public", ms: "Hari Raya Aidilfitri", en: "Hari Raya Aidilfitri", from: "2027-03-10", to: "2027-03-11" },
  { kind: "public", ms: "Hari Pekerja", en: "Labour Day", from: "2027-05-01" },
  { kind: "public", ms: "Hari Raya Aidiladha", en: "Hari Raya Aidiladha", from: "2027-05-17", to: "2027-05-18" },
  { kind: "public", ms: "Hari Wesak", en: "Wesak Day", from: "2027-05-20" },
  { kind: "public", ms: "Awal Muharam", en: "Awal Muharram", from: "2027-06-06" },
  { kind: "public", ms: "Hari Keputeraan Yang di-Pertuan Agong", en: "Agong's Birthday", from: "2027-06-07" },
  { kind: "public", ms: "Maulidur Rasul", en: "Maulidur Rasul", from: "2027-08-15" },
  { kind: "public", ms: "Hari Kebangsaan", en: "National Day", from: "2027-08-31" },
  { kind: "public", ms: "Hari Malaysia", en: "Malaysia Day", from: "2027-09-16" },
  { kind: "public", ms: "Deepavali", en: "Deepavali", from: "2027-10-28" },
  { kind: "public", ms: "Hari Krismas", en: "Christmas Day", from: "2027-12-25" },
];

export interface CalItem { id: string; kind: Kind; title: string; sub: string; date: string }

export const KIND_META: Record<Kind, { color: string; ms: string; en: string }> = {
  school: { color: "#16A34A", ms: "Cuti sekolah", en: "School holiday" },
  public: { color: "#E11D48", ms: "Cuti umum", en: "Public holiday" },
  key: { color: "#2F6FE4", ms: "Tarikh penting", en: "Key date" },
};

const pad = (n: number) => String(n).padStart(2, "0");
const key = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
function expand(from: string, to?: string): string[] {
  const out: string[] = [];
  const [y, m, d] = from.split("-").map(Number);
  const end = to ?? from;
  for (let c = new Date(y, m - 1, d); key(c) <= end; c.setDate(c.getDate() + 1)) out.push(key(c));
  return out;
}

/** Every school/public/key date for one state, grouped by day (YYYY-MM-DD). */
export function calendarFor(stateCode: string | null, lang: "en" | "ms"): Map<string, CalItem[]> {
  const group: Group = stateByCode(stateCode)?.group ?? "B";
  const map = new Map<string, CalItem[]>();
  ROWS.forEach((r, i) => {
    if (r.group && r.group !== group) return;
    if (r.only && !(stateCode && r.only.includes(stateCode))) return;
    if (r.except && stateCode && r.except.includes(stateCode)) return;
    const meta = KIND_META[r.kind];
    expand(r.from, r.to).forEach((d) => {
      const list = map.get(d) ?? [];
      list.push({ id: `${i}-${d}`, kind: r.kind, title: lang === "ms" ? r.ms : r.en, sub: lang === "ms" ? meta.ms : meta.en, date: d });
      map.set(d, list);
    });
  });
  return map;
}

/** The next school holiday (first day of the next block) on or after `fromKey`. */
export function nextSchoolHoliday(stateCode: string | null, fromKey: string, lang: "en" | "ms"): { title: string; start: string; end: string; days: number } | null {
  const group: Group = stateByCode(stateCode)?.group ?? "B";
  const rows = ROWS.filter((r) => r.kind === "school" && r.group === group && !r.only && (r.to ?? r.from) >= fromKey).sort((a, b) => a.from.localeCompare(b.from));
  // Skip the one-off Chinese New Year extras; headline the proper term breaks.
  const r = rows.find((x) => !x.ms.startsWith("Cuti tambahan")) ?? rows[0];
  if (!r) return null;
  const [y, m, d] = r.from.split("-").map(Number);
  const [fy, fm, fd] = fromKey.split("-").map(Number);
  const startMs = Date.UTC(y, m - 1, d), fromMs = Date.UTC(fy, fm - 1, fd);
  return { title: lang === "ms" ? r.ms : r.en, start: r.from, end: r.to ?? r.from, days: Math.round((startMs - fromMs) / 86400000) };
}

const LS = "rp_school_state";
export function loadState(): string | null {
  try { return localStorage.getItem(LS); } catch { return null; }
}
export function saveState(code: string | null): void {
  try { if (code) localStorage.setItem(LS, code); else localStorage.removeItem(LS); } catch { /* storage unavailable */ }
}
