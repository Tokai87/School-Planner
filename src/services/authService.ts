import { supabase } from "@/lib/supabase";

export async function signInWithGoogle(): Promise<void> {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${window.location.origin}/auth/callback`,
      queryParams: { access_type: "offline", prompt: "select_account" },
    },
  });
  if (error) throw error;
  // On success the browser is redirected to Google; nothing else to do here.
}

export async function signOut(): Promise<void> {
  const { error } = await supabase.auth.signOut();
  if (error) {
    // Server revoke failed (e.g. offline) — still clear the local session so the user is signed out on this device.
    await supabase.auth.signOut({ scope: "local" });
  }
}

/** Permanently deletes the signed-in user's account and all their data, then clears the local session. */
export async function deleteMyAccount(avatarPath?: string | null): Promise<void> {
  if (avatarPath) {
    // Best effort: remove the profile photo file (the database rows are removed by the RPC below).
    await supabase.storage.from("avatars").remove([avatarPath]).catch(() => undefined);
  }
  const { error } = await supabase.rpc("delete_my_account");
  if (error) throw error;
  await supabase.auth.signOut({ scope: "local" });
}
