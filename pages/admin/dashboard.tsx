"use client"

import { useEffect, useState } from "react"
import { createClient } from "@supabase/supabase-js"

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export default function AdminDashboard() {
  const [bookings, setBookings] = useState<any[]>([])

  useEffect(() => {
    // Fetch existing bookings
    supabase.from("bookings").select("*").then(({ data }) => {
      if (data) setBookings(data)
    })

    // Subscribe to new bookings in realtime
    const channel = supabase
      .channel("bookings-changes")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "bookings" },
        (payload) => {
          setBookings((prev) => [...prev, payload.new])
        }
      )
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  return (
    <div>
      <h1>Bookings Dashboard</h1>
      <ul>
        {bookings.map((b) => (
          <li key={b.id}>{b.name} - {b.date} - {b.status}</li>
        ))}
      </ul>
    </div>
  )
}
