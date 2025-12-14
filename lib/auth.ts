"use server"

import { cookies } from "next/headers"

export interface User {
  id: string
  email: string
  username: string
  full_name: string
  bio: string
  avatar_url: string
}

const MOCK_USERS: Record<string, User & { password: string }> = {
  "john@example.com": {
    id: "00000000-0000-0000-0000-000000000001",
    email: "john@example.com",
    username: "johndoe",
    full_name: "John Doe",
    bio: "Photography enthusiast 📸",
    avatar_url: "/man.jpg",
    password: "password123",
  },
  "jane@example.com": {
    id: "00000000-0000-0000-0000-000000000002",
    email: "jane@example.com",
    username: "janesmith",
    full_name: "Jane Smith",
    bio: "Travel blogger ✈️",
    avatar_url: "/diverse-woman-portrait.png",
    password: "password123",
  },
  "mike@example.com": {
    id: "00000000-0000-0000-0000-000000000003",
    email: "mike@example.com",
    username: "mikeross",
    full_name: "Mike Ross",
    bio: "Nature lover 🌲",
    avatar_url: "/man-beard.jpg",
    password: "password123",
  },
}

export async function login(email: string, password: string) {
  console.log("[v0] Login attempt:", email)

  const userRecord = MOCK_USERS[email]

  if (!userRecord || userRecord.password !== password) {
    console.log("[v0] Login failed: Invalid credentials")
    return { error: "Invalid email or password" }
  }

  const { password: _, ...user } = userRecord

  console.log("[v0] Login successful:", user.username)

  const cookieStore = await cookies()
  cookieStore.set("auth_user", JSON.stringify(user), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7, // 1 week
  })

  return { user }
}

export async function signup(email: string, username: string, password: string, fullName: string) {
  console.log("[v0] Signup attempt:", email, username)

  if (MOCK_USERS[email]) {
    return { error: "Email already registered" }
  }

  const newUser: User = {
    id: `user-${Date.now()}`,
    email,
    username,
    full_name: fullName,
    bio: "",
    avatar_url: "/diverse-group.png",
  }

  MOCK_USERS[email] = { ...newUser, password }

  console.log("[v0] Signup successful:", newUser.username)

  const cookieStore = await cookies()
  cookieStore.set("auth_user", JSON.stringify(newUser), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
  })

  return { user: newUser }
}

export async function logout() {
  console.log("[v0] Logout")
  const cookieStore = await cookies()
  cookieStore.delete("auth_user")
}

export async function getCurrentUser(): Promise<User | null> {
  const cookieStore = await cookies()
  const userCookie = cookieStore.get("auth_user")?.value

  if (!userCookie) {
    console.log("[v0] No user cookie found")
    return null
  }

  try {
    const user = JSON.parse(userCookie) as User
    console.log("[v0] Current user:", user.username)
    return user
  } catch (error) {
    console.log("[v0] Failed to parse user cookie:", error)
    return null
  }
}
