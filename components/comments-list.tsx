import Link from "next/link"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import type { Comment } from "@/lib/comments"

interface CommentsListProps {
  comments: Comment[]
}

export function CommentsList({ comments }: CommentsListProps) {
  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000)

    if (seconds < 60) return `${seconds}s`
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m`
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h`
    return `${Math.floor(seconds / 86400)}d`
  }

  return (
    <>
      {comments.map((comment) => (
        <div key={comment.id} className="flex gap-3">
          <Link href={`/profile/${comment.user.username}`}>
            <Avatar className="h-8 w-8">
              <AvatarImage src={comment.user.avatar_url || "/placeholder.svg"} alt={comment.user.username} />
              <AvatarFallback>{comment.user.username[0].toUpperCase()}</AvatarFallback>
            </Avatar>
          </Link>
          <div className="flex-1">
            <div>
              <Link href={`/profile/${comment.user.username}`} className="font-semibold text-sm mr-2">
                {comment.user.username}
              </Link>
              <span className="text-sm">{comment.content}</span>
            </div>
            <div className="text-xs text-muted-foreground mt-1">{formatTimeAgo(comment.created_at)}</div>
          </div>
        </div>
      ))}
    </>
  )
}
