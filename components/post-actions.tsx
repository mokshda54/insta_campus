"use client"

import { useState } from "react"
import { Heart, MessageCircle, Send, Bookmark } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { toggleLike } from "@/lib/likes"

interface PostActionsProps {
  postId: string
  initialLiked: boolean
  initialLikesCount: number
}

export function PostActions({ postId, initialLiked, initialLikesCount }: PostActionsProps) {
  const [isLiked, setIsLiked] = useState(initialLiked)
  const [likesCount, setLikesCount] = useState(initialLikesCount)

  const handleLike = async () => {
    try {
      const result = await toggleLike(postId, "current-user-id")
      setIsLiked(result.liked)
      setLikesCount(result.count)
    } catch (error) {
      console.error("Failed to toggle like:", error)
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={handleLike} className="hover:opacity-70">
            <Heart className={cn("h-6 w-6", isLiked && "fill-red-500 text-red-500")} />
          </Button>
          <Button variant="ghost" size="icon">
            <MessageCircle className="h-6 w-6" />
          </Button>
          <Button variant="ghost" size="icon">
            <Send className="h-6 w-6" />
          </Button>
        </div>
        <Button variant="ghost" size="icon">
          <Bookmark className="h-6 w-6" />
        </Button>
      </div>

      <div className="font-semibold text-sm mt-2">{likesCount} likes</div>
    </div>
  )
}
