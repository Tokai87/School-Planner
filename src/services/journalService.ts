import { supabase } from "@/lib/supabase";

export interface JournalEntry {
  id: string;
  entry_date: string;
  mood: number | null;
  title: string | null;
  body: string;
  subject_id: string | null;
  created_at: string;
  updated_at: string;
}
export type JournalInput = Pick<JournalEntry, "entry_date" | "mood" | "title" | "body" | "subject_id">;

export async function listJournal(): Promise<JournalEntry[]> {
  const { data, error } = await supabase.from("journal_entries").select("*").order("entry_date", { ascending: false }).order("created_at", { ascending: false });
  if (error) throw error;
  return (data as JournalEntry[]) ?? [];
}

export async function saveJournal(input: JournalInput, id?: string): Promise<JournalEntry> {
  const row = { ...input, updated_at: new Date().toISOString() };
  const q = id ? supabase.from("journal_entries").update(row).eq("id", id) : supabase.from("journal_entries").insert(row);
  const { data, error } = await q.select("*").single();
  if (error) throw error;
  return data as JournalEntry;
}

export async function deleteJournal(id: string): Promise<void> {
  const { error } = await supabase.from("journal_entries").delete().eq("id", id);
  if (error) throw error;
}
