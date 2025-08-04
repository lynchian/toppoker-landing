"use server"

import { supabase } from "@/lib/supabaseClient"
import { revalidatePath } from "next/cache"

export async function addWaitlistEntry(prevState: any, formData: FormData) {
  const name = formData.get("name") as string
  const email = formData.get("email") as string

  if (!name || name.trim() === "") {
    return { message: "Name is required.", success: false }
  }

  if (!email || email.trim() === "") {
    return { message: "Email is required.", success: false }
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { message: "Please enter a valid email address.", success: false }
  }

  if (!supabase) {
    console.error("Supabase client is not initialized. Check environment variables.")
    return { message: "Database connection error. Please try again later.", success: false }
  }

  try {
    const { data, error } = await supabase.from("waitlist_entries").insert([{ name, email }]).select()

    if (error) {
      console.error("Error inserting data:", error)
      return { message: `Error: ${error.message}`, success: false }
    }

    revalidatePath("/") // Revalidate the home page to show updated data if any counters were present

    return { message: "Successfully joined the waitlist!", success: true }
  } catch (e: any) {
    console.error("Unexpected error:", e)
    return { message: `An unexpected error occurred: ${e.message}`, success: false }
  }
}
