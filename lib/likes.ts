"use server"

// Mock likes data
const MOCK_LIKES: Record<string, Set<string>> = {
  "10000000-0000-0000-0000-000000000001": new Set([
    "00000000-0000-0000-0000-000000000002",
    "00000000-0000-0000-0000-000000000003",
  ]),
  "10000000-0000-0000-0000-000000000002": new Set(["00000000-0000-0000-0000-000000000001"]),
}

export async function toggleLike(postId: string, userId: string): Promise<{ liked: boolean; count: number }> {
  // Mock - replace with database insert/delete
  if (!MOCK_LIKES[postId]) {
    MOCK_LIKES[postId] = new Set()
  }

  const liked = MOCK_LIKES[postId].has(userId)

  if (liked) {
    MOCK_LIKES[postId].delete(userId)
  } else {
    MOCK_LIKES[postId].add(userId)
  }

  return {
    liked: !liked,
    count: MOCK_LIKES[postId].size,
  }
}

export async function isPostLiked(postId: string, userId: string): Promise<boolean> {
  // Mock - replace with database query
  return MOCK_LIKES[postId]?.has(userId) || false
}

export async function getLikesCount(postId: string): Promise<number> {
  // Mock - replace with database query
  return MOCK_LIKES[postId]?.size || 0
}
