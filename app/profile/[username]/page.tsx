import { notFound } from "next/navigation"
import Image from "next/image"
import { Grid3x3, Settings } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Navbar } from "@/components/navbar"
import { AuthGuard } from "@/components/auth-guard"
import { getUserProfile, getUserPosts } from "@/lib/users"
import { getCurrentUser } from "@/lib/auth"
import { FollowButton } from "@/components/follow-button"

export default async function ProfilePage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params
  const [profile, currentUser, posts] = await Promise.all([
    getUserProfile(username),
    getCurrentUser(),
    getUserPosts(username),
  ])

  if (!profile) {
    notFound()
  }

  const isOwnProfile = currentUser?.username === username

  return (
    <AuthGuard>
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container max-w-4xl mx-auto py-8 px-4">
          {/* Profile Header */}
          <div className="flex flex-col md:flex-row gap-8 mb-8">
            <Avatar className="h-32 w-32 md:h-40 md:w-40">
              <AvatarImage src={profile.avatar_url || "/placeholder.svg"} alt={profile.username} />
              <AvatarFallback className="text-4xl">{profile.username[0].toUpperCase()}</AvatarFallback>
            </Avatar>

            <div className="flex-1 space-y-4">
              <div className="flex items-center gap-4">
                <h1 className="text-2xl font-semibold">{profile.username}</h1>
                {isOwnProfile ? (
                  <Button variant="outline" size="sm">
                    <Settings className="h-4 w-4 mr-2" />
                    Edit Profile
                  </Button>
                ) : (
                  <FollowButton username={username} initialIsFollowing={profile.is_following} />
                )}
              </div>

              <div className="flex gap-8">
                <div>
                  <span className="font-semibold">{profile.posts_count}</span> posts
                </div>
                <div>
                  <span className="font-semibold">{profile.followers_count}</span> followers
                </div>
                <div>
                  <span className="font-semibold">{profile.following_count}</span> following
                </div>
              </div>

              <div>
                <div className="font-semibold">{profile.full_name}</div>
                <div className="text-sm whitespace-pre-line">{profile.bio}</div>
              </div>
            </div>
          </div>

          {/* Posts Grid */}
          <Tabs defaultValue="posts" className="w-full">
            <TabsList className="w-full justify-center">
              <TabsTrigger value="posts" className="flex items-center gap-2">
                <Grid3x3 className="h-4 w-4" />
                Posts
              </TabsTrigger>
            </TabsList>
            <TabsContent value="posts" className="mt-6">
              <div className="grid grid-cols-3 gap-1 md:gap-4">
                {posts.map((post) => (
                  <div key={post.id} className="relative aspect-square bg-muted cursor-pointer group">
                    <Image
                      src={post.image_url || "/placeholder.svg"}
                      alt={post.caption || "Post"}
                      fill
                      className="object-cover group-hover:opacity-75 transition-opacity"
                    />
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </AuthGuard>
  )
}
