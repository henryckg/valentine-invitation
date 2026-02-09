import { NextResponse } from "next/server"
import { createClient } from "@libsql/client"

const client = createClient({
  url: process.env.TURSO_DB_URL ?? "",
  authToken: process.env.TURSO_DB_TOKEN ?? ""
})

export async function POST() {
  try {
    const sql = "INSERT INTO message (response) VALUES (?)"
    await client.execute({
      sql,
      args: ["Said yes"] 
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error }, { status: 500 })
  }
}
