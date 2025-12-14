"use server"

export interface Comment {
  id: string
  user_id: string
  post_id: string
  content: string
  created_at: string
  user: {
    username: string
    avatar_url: string
  }
}

// Mock comments data
const MOCK_COMMENTS: Record<string, Comment[]> = {
  "10000000-0000-0000-0000-000000000001": [
    {
      id: "c1",
      user_id: "00000000-0000-0000-0000-000000000002",
      post_id: "10000000-0000-0000-0000-000000000001",
      content: "Amazing shot!",
      created_at: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
      user: {
        username: "janesmith",
        avatar_url: "/placeholder.svg?height=100&width=100",
      },
    },
    {
      id: "c2",
      user_id: "00000000-0000-0000-0000-000000000003",
      post_id: "10000000-0000-0000-0000-000000000001",
      content: "Love the colors!",
      created_at: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
      user: {
        username: "mikejohnson",
        avatar_url: "/placeholder.svg?height=100&width=100",
      },
    },
  ],
  "10000000-0000-0000-0000-000000000002": [
    {
      id: "c3",
      user_id: "00000000-0000-0000-0000-000000000001",
      post_id: "10000000-0000-0000-0000-000000000002",
      content: "Looks so relaxing!",
      created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      user: {
        username: "johndoe",
        avatar_url: "/placeholder.svg?height=100&width=100",
      },
    },
  ],
}

export async function getComments(postId: string): Promise<Comment[]> {
  // Mock - replace with database query
  return MOCK_COMMENTS[postId] || []
}

export async function addComment(postId: string, userId: string, content: string): Promise<Comment> {
  // Mock - replace with database insert
  const newComment: Comment = {
    id: `c-${Date.now()}`,
    user_id: userId,
    post_id: postId,
    content,
    created_at: new Date().toISOString(),
    user: {
      username: "currentuser",
      avatar_url: "/placeholder.svg?height=100&width=100",
    },
  }

  if (!MOCK_COMMENTS[postId]) {
    MOCK_COMMENTS[postId] = []
  }
  MOCK_COMMENTS[postId].push(newComment)

  return newComment
}
