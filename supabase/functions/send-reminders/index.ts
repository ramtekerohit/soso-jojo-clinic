// supabase/functions/send-reminders/index.ts
import { serve } from "https://deno.land/std/http/server.ts"
import { createClient } from "https://esm.sh/@supabase/supabase-js@2"

const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
)

serve(async () => {
  const now = new Date()
  const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000)

  const { data: bookings, error } = await supabase
    .from("bookings")
    .select("*")
    .gte("date", now.toISOString())
    .lte("date", tomorrow.toISOString())

  if (error) {
    console.error(error)
    return new Response("Error fetching bookings", { status: 500 })
  }

  for (const b of bookings || []) {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${Deno.env.get("RESEND_API_KEY")}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "clinic@soso-jojo.com",
        to: b.email,
        subject: "Appointment Reminder",
        html: `<p>Hello ${b.name},<br/>This is a reminder for your session on <b>${b.date}</b>.</p>`,
      }),
    })
  }

  return new Response("Reminders sent", { status: 200 })
})
