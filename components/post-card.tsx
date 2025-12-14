"use client"
import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { Post } from "@/lib/posts"

interface PostCardProps {
  post: Post
}

export function PostCard({ post }: PostCardProps) {
  const [isLiked, setIsLiked] = useState(post.is_liked)
  const [likesCount, setLikesCount] = useState(post.likes_count)

  const handleLike = () => {
    setIsLiked(!isLiked)
    setLikesCount(isLiked ? likesCount - 1 : likesCount + 1)
  }

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000)

    if (seconds < 60) return `${seconds}s ago`
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`
    return `${Math.floor(seconds / 86400)}d ago`
  }

  return (
    <article className="border border-border/50 bg-card rounded-2xl overflow-hidden hover:border-border transition-all">
      {/* Post Header */}
      <div className="flex items-center justify-between px-5 py-4">
        <Link
          href={`/profile/${post.user.username}`}
          className="flex items-center gap-3 hover:opacity-70 transition-opacity"
        >
          <Avatar className="h-11 w-11 ring-2 ring-primary/10">
            <AvatarImage src={post.user.avatar_url || "/placeholder.svg"} alt={post.user.username} />
            <AvatarFallback className="bg-gradient-to-br from-primary to-secondary text-primary-foreground text-sm font-semibold">
              {post.user.username[0].toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-bold text-sm">{post.user.username}</p>
            <p className="text-xs text-muted-foreground">{formatTimeAgo(post.created_at)}</p>
          </div>
        </Link>
        <Button variant="ghost" size="icon" className="h-9 w-9 hover:bg-accent/50 rounded-xl">
          <MoreHorizontal className="h-5 w-5" />
        </Button>
      </div>

      <div className="relative aspect-square bg-muted/30 mx-2 rounded-xl overflow-hidden">
        <Image
          src={post.image_url || "/placeholder.svg"}
          alt={post.caption || "Post"}
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Post Actions */}
      <div className="px-5 py-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleLike}
              className="h-10 w-10 hover:bg-transparent hover:scale-110 transition-all rounded-xl"
            >
              <Heart
                className={cn(
                  "h-6 w-6 transition-all",
                  isLiked ? "fill-primary text-primary scale-110" : "text-foreground",
                )}
              />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10 hover:bg-transparent hover:scale-110 transition-all rounded-xl"
              asChild
            >
              <Link href={`/post/${post.id}`}>
                <MessageCircle className="h-6 w-6" />
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-10 w-10 hover:bg-transparent hover:scale-110 transition-all rounded-xl"
            >
              <Send className="h-6 w-6" />
            </Button>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-10 w-10 hover:bg-transparent hover:scale-110 transition-all rounded-xl"
          >
            <Bookmark className="h-6 w-6" />
          </Button>
        </div>

        <div className="font-bold text-base bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          {likesCount.toLocaleString()} likes
        </div>

        {/* Caption */}
        {post.caption && (
          <div className="text-sm leading-relaxed">
            <Link
              href={`/profile/${post.user.username}`}
              className="font-bold mr-2 hover:text-primary transition-colors"
            >
              {post.user.username}
            </Link>
            <span className="text-foreground/90">{post.caption}</span>
          </div>
        )}

        {/* Comments */}
        {post.comments_count > 0 && (
          <Link
            href={`/post/${post.id}`}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors block font-medium"
          >
            View all {post.comments_count} comments
          </Link>
        )}
      </div>
    </article>
  )
}
