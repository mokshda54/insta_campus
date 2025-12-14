import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Navbar } from "@/components/navbar"
import { AuthGuard } from "@/components/auth-guard"
import { getPostById } from "@/lib/posts"
import { getComments } from "@/lib/comments"
import { getCurrentUser } from "@/lib/auth"
import { PostActions } from "@/components/post-actions"
import { CommentsList } from "@/components/comments-list"
import { CommentForm } from "@/components/comment-form"

export default async function PostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const [post, comments, currentUser] = await Promise.all([getPostById(id), getComments(id), getCurrentUser()])

  if (!post) {
    notFound()
  }

  return (
    <AuthGuard>
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container max-w-4xl mx-auto py-6 px-4">
          <Button variant="ghost" size="sm" asChild className="mb-4">
            <Link href="/">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Link>
          </Button>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Post Image */}
            <div className="relative aspect-square bg-muted rounded-lg overflow-hidden">
              <Image
                src={post.image_url || "/placeholder.svg"}
                alt={post.caption || "Post"}
                fill
                className="object-cover"
              />
            </div>

            {/* Post Details */}
            <div className="flex flex-col">
              {/* Post Header */}
              <div className="flex items-center gap-3 pb-4 border-b border-border">
                <Link href={`/profile/${post.user.username}`}>
                  <Avatar>
                    <AvatarImage src={post.user.avatar_url || "/placeholder.svg"} alt={post.user.username} />
                    <AvatarFallback>{post.user.username[0].toUpperCase()}</AvatarFallback>
                  </Avatar>
                </Link>
                <Link href={`/profile/${post.user.username}`} className="font-semibold">
                  {post.user.username}
                </Link>
              </div>

              {/* Comments Section */}
              <div className="flex-1 overflow-y-auto py-4 space-y-4">
                {/* Caption as first comment */}
                {post.caption && (
                  <div className="flex gap-3">
                    <Link href={`/profile/${post.user.username}`}>
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={post.user.avatar_url || "/placeholder.svg"} alt={post.user.username} />
                        <AvatarFallback>{post.user.username[0].toUpperCase()}</AvatarFallback>
                      </Avatar>
                    </Link>
                    <div className="flex-1">
                      <Link href={`/profile/${post.user.username}`} className="font-semibold text-sm mr-2">
                        {post.user.username}
                      </Link>
                      <span className="text-sm">{post.caption}</span>
                    </div>
                  </div>
                )}

                <CommentsList comments={comments} />
              </div>

              {/* Post Actions */}
              <div className="border-t border-border pt-4 space-y-2">
                <PostActions postId={post.id} initialLiked={post.is_liked} initialLikesCount={post.likes_count} />

                {currentUser && <CommentForm postId={post.id} userId={currentUser.id} />}
              </div>
            </div>
          </div>
        </main>
      </div>
    </AuthGuard>
  )
}
