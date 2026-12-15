import { supabase } from "./supabaseClient"

export async function getMeasurements() {
  const { data, error } = await supabase
    .from("measurements")
    .select("id, label, value, created_at")
    .order("id", { ascending: true })

  if (error) {
    throw new Error(error.message)
  }

  return data
}
