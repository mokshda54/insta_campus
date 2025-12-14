"use server"

export interface Post {
  id: string
  user_id: string
  image_url: string
  caption: string
  created_at: string
  user: {
    username: string
    avatar_url: string
    full_name: string
  }
  likes_count: number
  comments_count: number
  is_liked: boolean
}

// Mock posts data - replace with database queries
const MOCK_POSTS: Post[] = [
  {
    id: "10000000-0000-0000-0000-000000000001",
    user_id: "00000000-0000-0000-0000-000000000001",
    image_url: "/beautiful-sunset.png",
    caption: "Beautiful sunset today! 🌅",
    created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    user: {
      username: "johndoe",
      avatar_url: "/man.jpg",
      full_name: "John Doe",
    },
    likes_count: 42,
    comments_count: 5,
    is_liked: false,
  },
  {
    id: "10000000-0000-0000-0000-000000000002",
    user_id: "00000000-0000-0000-0000-000000000002",
    image_url: "/tropical-beach.png",
    caption: "Beach vibes 🏖️",
    created_at: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    user: {
      username: "janesmith",
      avatar_url: "/diverse-woman-portrait.png",
      full_name: "Jane Smith",
    },
    likes_count: 128,
    comments_count: 12,
    is_liked: true,
  },
  {
    id: "10000000-0000-0000-0000-000000000003",
    user_id: "00000000-0000-0000-0000-000000000001",
    image_url: "/mountain-hiking.png",
    caption: "Hiking adventures 🏔️",
    created_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    user: {
      username: "johndoe",
      avatar_url: "/man.jpg",
      full_name: "John Doe",
    },
    likes_count: 89,
    comments_count: 8,
    is_liked: false,
  },
  {
    id: "10000000-0000-0000-0000-000000000004",
    user_id: "00000000-0000-0000-0000-000000000003",
    image_url: "/pasta-food.jpg",
    caption: "Delicious pasta! 🍝",
    created_at: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    user: {
      username: "mikejohnson",
      avatar_url: "/man-beard.jpg",
      full_name: "Mike Johnson",
    },
    likes_count: 64,
    comments_count: 3,
    is_liked: false,
  },
]

import { getCurrentUser } from "./auth"

export async function getPosts(): Promise<Post[]> {
  const currentUser = await getCurrentUser()

  // Mock - replace with database query
  return MOCK_POSTS.map((post) => ({
    ...post,
    user: {
      ...post.user,
      avatar_url:
        post.user.username === "johndoe"
          ? "/man.jpg"
          : post.user.username === "janesmith"
            ? "/diverse-woman-portrait.png"
            : "/man-beard.jpg",
    },
  }))
}

export async function getPostById(postId: string): Promise<Post | null> {
  // Mock - replace with database query
  const post = MOCK_POSTS.find((p) => p.id === postId)
  return post || null
}

export async function createPost(userId: string, imageUrl: string, caption: string): Promise<Post> {
  const currentUser = await getCurrentUser()

  if (!currentUser) {
    throw new Error("User not authenticated")
  }

  const newPost: Post = {
    id: `post-${Date.now()}`,
    user_id: userId,
    image_url: imageUrl,
    caption,
    created_at: new Date().toISOString(),
    user: {
      username: currentUser.username,
      avatar_url: currentUser.avatar_url,
      full_name: currentUser.full_name,
    },
    likes_count: 0,
    comments_count: 0,
    is_liked: false,
  }

  MOCK_POSTS.unshift(newPost)
  return newPost
}
