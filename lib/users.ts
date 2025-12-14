"use server"

import type { Post } from "./posts"

export interface UserProfile {
  id: string
  username: string
  full_name: string
  bio: string
  avatar_url: string
  posts_count: number
  followers_count: number
  following_count: number
  is_following: boolean
}

// Mock user profiles - replace with database queries
const MOCK_PROFILES: Record<string, UserProfile> = {
  johndoe: {
    id: "00000000-0000-0000-0000-000000000001",
    username: "johndoe",
    full_name: "John Doe",
    bio: "Photography enthusiast 📷\nTravel lover 🌍",
    avatar_url: "/man.jpg",
    posts_count: 24,
    followers_count: 1234,
    following_count: 567,
    is_following: false,
  },
  janesmith: {
    id: "00000000-0000-0000-0000-000000000002",
    username: "janesmith",
    full_name: "Jane Smith",
    bio: "Travel blogger ✈️\nFoodie 🍕",
    avatar_url: "/diverse-woman-portrait.png",
    posts_count: 42,
    followers_count: 5678,
    following_count: 432,
    is_following: true,
  },
  mikeross: {
    id: "00000000-0000-0000-0000-000000000003",
    username: "mikeross",
    full_name: "Mike Ross",
    bio: "Nature lover 🌲",
    avatar_url: "/man-beard.jpg",
    posts_count: 18,
    followers_count: 890,
    following_count: 234,
    is_following: false,
  },
}

export async function getUserProfile(username: string): Promise<UserProfile | null> {
  // Mock - replace with database query
  return MOCK_PROFILES[username] || null
}

export async function getUserPosts(username: string): Promise<Post[]> {
  // Mock - replace with database query
  const mockPosts: Post[] = [
    {
      id: "1",
      user_id: "1",
      image_url: "/user-post-1.jpg",
      caption: "Amazing view!",
      created_at: new Date().toISOString(),
      user: {
        username,
        avatar_url: "/placeholder.svg?height=100&width=100",
        full_name: "User",
      },
      likes_count: 45,
      comments_count: 3,
      is_liked: false,
    },
    {
      id: "2",
      user_id: "1",
      image_url: "/user-post-2.jpg",
      caption: "Beautiful day",
      created_at: new Date().toISOString(),
      user: {
        username,
        avatar_url: "/placeholder.svg?height=100&width=100",
        full_name: "User",
      },
      likes_count: 67,
      comments_count: 8,
      is_liked: true,
    },
    {
      id: "3",
      user_id: "1",
      image_url: "/user-post-3.jpg",
      caption: "Good times",
      created_at: new Date().toISOString(),
      user: {
        username,
        avatar_url: "/placeholder.svg?height=100&width=100",
        full_name: "User",
      },
      likes_count: 89,
      comments_count: 12,
      is_liked: false,
    },
  ]

  return mockPosts
}

export async function toggleFollow(username: string): Promise<{ success: boolean }> {
  // Mock - replace with database update
  const profile = MOCK_PROFILES[username]
  if (profile) {
    profile.is_following = !profile.is_following
    profile.followers_count += profile.is_following ? 1 : -1
  }
  return { success: true }
}
