// supabase/functions/send-booking-email/index.ts
import "jsr:@supabase/functions-js/edge-runtime.d.ts";

export default async (req: Request) => {
  try {
    const { name, email, date, message } = await req.json();

    // Example: using Resend for email
    const apiKey = Deno.env.get("RESEND_API_KEY")!;
    const to = Deno.env.get("ADMIN_EMAIL")!;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Soso-Jojo Clinic <no-reply@sosojojo.com>",
        to: [to],
        subject: "New Booking Received",
        html: `
          <h2>New Booking</h2>
          <p><b>Name:</b> ${name}</p>
          <p><b>Email:</b> ${email}</p>
          <p><b>Date:</b> ${date}</p>
          <p><b>Message:</b> ${message || "No message"}</p>
        `,
      }),
    });

    const data = await res.json();

    return new Response(JSON.stringify({ success: true, data }), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
};
