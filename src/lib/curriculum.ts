import type { Role } from "@/types/database";

/** A default subject offered when setting up a planner. `core` ones start ticked. */
export interface DefaultSubject { key: string; ms: string; en: string; color: string; core: boolean }

const S = (key: string, ms: string, en: string, color: string, core = true): DefaultSubject => ({ key, ms, en, color, core });

const BM = S("bm", "Bahasa Melayu", "Malay Language", "#F97316");
const BI = S("bi", "Bahasa Inggeris", "English", "#3B82F6");
const MAT = S("mat", "Matematik", "Mathematics", "#14B8A6");
const SAINS = S("sains", "Sains", "Science", "#EC4899");
const PI = S("pi", "Pendidikan Islam", "Islamic Education", "#8B5CF6");
const PM = S("pm", "Pendidikan Moral", "Moral Education", "#6366F1", false);
const SEJ = S("sej", "Sejarah", "History", "#B45309");
const GEO = S("geo", "Geografi", "Geography", "#22A35A");
const PSV = S("psv", "Pendidikan Seni Visual", "Visual Arts", "#F59E0B");
const MUZ = S("muz", "Pendidikan Muzik", "Music", "#2563EB");
const PJ = S("pj", "Pendidikan Jasmani", "Physical Education", "#7C3AED");
const PK = S("pk", "Pendidikan Kesihatan", "Health Education", "#10B981");
const PJPK = S("pjpk", "Pendidikan Jasmani dan Kesihatan", "Physical & Health Education", "#7C3AED");
const RBT = S("rbt", "Reka Bentuk dan Teknologi", "Design & Technology", "#0EA5E9");
const ASK = S("ask", "Asas Sains Komputer", "Computer Science Basics", "#64748B");
const ARAB = S("arab", "Bahasa Arab", "Arabic", "#A16207", false);

/** KSSR (SK) lists for Year 1–3 and Year 4–6; KSSM (SMK) for Form 1–3 and Form 4–5. */
const LOWER_PRIMARY = [BM, BI, MAT, SAINS, PI, PM, PJ, PK, PSV, MUZ];
const UPPER_PRIMARY = [BM, BI, MAT, SAINS, PI, PM, SEJ, PJ, PK, PSV, MUZ, RBT, ASK];
const LOWER_SECONDARY = [BM, BI, MAT, SAINS, SEJ, GEO, PI, PM, PJPK, RBT, PSV, ASK, MUZ, ARAB].map((s) => (s.key === "muz" ? { ...s, core: false } : s));
const UPPER_SECONDARY = [
  BM, BI, MAT, SAINS, SEJ, PI, PM, PJPK,
  S("mtamb", "Matematik Tambahan", "Additional Mathematics", "#0D9488", false),
  S("fizik", "Fizik", "Physics", "#6366F1", false),
  S("kimia", "Kimia", "Chemistry", "#EF4444", false),
  S("bio", "Biologi", "Biology", "#22A35A", false),
  S("akaun", "Prinsip Perakaunan", "Principles of Accounting", "#0EA5E9", false),
  S("ekon", "Ekonomi", "Economics", "#F59E0B", false),
  S("biz", "Perniagaan", "Business", "#F97316", false),
  { ...GEO, core: false },
  { ...PSV, core: false },
  S("sk", "Sains Komputer", "Computer Science", "#64748B", false),
  S("ksm", "Kesusasteraan Melayu", "Malay Literature", "#EC4899", false),
  S("lit", "Literature in English", "Literature in English", "#8B5CF6", false),
  ARAB,
];

/** Default subjects for a school level ("Year 4", "Form 2" …). Falls back to the upper stage of the role. */
export function defaultSubjects(level: string | null | undefined, role: Role): DefaultSubject[] {
  const n = Number(/\d+/.exec(level ?? "")?.[0] ?? 0);
  const primary = /^Year/i.test(level ?? "") || (!level && role === "primary_student");
  if (primary) return n >= 1 && n <= 3 ? LOWER_PRIMARY : UPPER_PRIMARY;
  return n >= 1 && n <= 3 ? LOWER_SECONDARY : UPPER_SECONDARY;
}
