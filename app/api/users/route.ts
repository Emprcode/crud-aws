import { type NextRequest, NextResponse } from "next/server"
import type { User } from "@/types/user"

// In-memory storage (resets on server restart)
const users: User[] = []
let nextId = 1

export async function GET() {
  return NextResponse.json(users)
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { firstName, lastName, email, phone } = body

    if (!firstName || !lastName || !email || !phone) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    const newUser: User = {
      id: String(nextId++),
      firstName,
      lastName,
      email,
      phone,
    }

    users.push(newUser)
    return NextResponse.json(newUser, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to add user" }, { status: 500 })
  }
}
