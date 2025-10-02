import type { NextApiRequest, NextApiResponse } from "next";
import { createClient } from "@supabase/supabase-js";

// Initialize Supabase client (server-side)
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY! // service role for writes
);

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "POST") {
    try {
      const { name, email, date, message } = req.body;

      // 1) Save booking to Supabase DB
      const { data, error } = await supabase
        .from("bookings")
        .insert([{ name, email, date, message }]);

      if (error) throw error;

      // 2) Call Supabase Edge Function to send email
      await fetch(`${process.env.NEXT_PUBLIC_SUPABASE_FUNCTION_URL}/send-booking-email`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, date, message }),
      });

      // 3) Return success response
      return res.status(201).json({ message: "Booking created", booking: data });
    } catch (err: any) {
      return res.status(500).json({ error: err.message });
    }
  }

  return res.status(405).json({ error: "Method not allowed" });
}
