import type { NextApiRequest, NextApiResponse } from "next"

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === "POST") {
    const { email } = req.body
    return res.status(200).json({ message: `Magic link sent to ${email}` })
  }
  return res.status(405).json({ error: "Method not allowed" })
}
