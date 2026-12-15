/// <reference types="vite/client" />

import { createClient } from "@supabase/supabase-js"
import type { Database } from "../types/database"

const url = import.meta.env.VITE_SUPABASE_URL
const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

if (!url || !publishableKey) {
  throw new Error("Uzupełnij VITE_SUPABASE_URL i VITE_SUPABASE_PUBLISHABLE_KEY w .env.local")
}

export const supabase = createClient<Database>(url, publishableKey)
