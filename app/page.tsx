import { AuthGuard } from "@/components/auth-guard"
import { Navbar } from "@/components/navbar"
import { PostCard } from "@/components/post-card"
import { getPosts } from "@/lib/posts"

export default async function HomePage() {
  const posts = await getPosts()

  return (
    <AuthGuard>
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container max-w-2xl mx-auto py-8 px-4">
          <div className="space-y-8">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </main>
      </div>
    </AuthGuard>
  )
}
