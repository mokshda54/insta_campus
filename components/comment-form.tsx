"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { addComment } from "@/lib/comments"

interface CommentFormProps {
  postId: string
  userId: string
}

export function CommentForm({ postId, userId }: CommentFormProps) {
  const router = useRouter()
  const [comment, setComment] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!comment.trim()) return

    setLoading(true)
    try {
      await addComment(postId, userId, comment)
      setComment("")
      router.refresh()
    } catch (error) {
      console.error("Failed to add comment:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <Input
        type="text"
        placeholder="Add a comment..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        disabled={loading}
      />
      <Button type="submit" disabled={loading || !comment.trim()}>
        Post
      </Button>
    </form>
  )
}
