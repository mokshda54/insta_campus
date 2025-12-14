import { AuthGuard } from "@/components/auth-guard"
import { Navbar } from "@/components/navbar"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Heart, MessageCircle, UserPlus } from "lucide-react"

const MOCK_NOTIFICATIONS = [
  {
    id: "1",
    type: "like",
    user: { username: "janesmith", avatar: "/placeholder.svg?height=100&width=100" },
    text: "liked your post",
    time: "2h ago",
  },
  {
    id: "2",
    type: "comment",
    user: { username: "mikejohnson", avatar: "/placeholder.svg?height=100&width=100" },
    text: "commented on your post",
    time: "5h ago",
  },
  {
    id: "3",
    type: "follow",
    user: { username: "sarahwilson", avatar: "/placeholder.svg?height=100&width=100" },
    text: "started following you",
    time: "1d ago",
  },
]

export default function NotificationsPage() {
  return (
    <AuthGuard>
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container max-w-2xl mx-auto py-6 px-4">
          <h1 className="text-2xl font-bold mb-6">Notifications</h1>
          <div className="space-y-4">
            {MOCK_NOTIFICATIONS.map((notification) => (
              <div key={notification.id} className="flex items-center gap-3 p-3 hover:bg-muted rounded-lg">
                <Avatar>
                  <AvatarImage src={notification.user.avatar || "/placeholder.svg"} alt={notification.user.username} />
                  <AvatarFallback>{notification.user.username[0].toUpperCase()}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="text-sm">
                    <span className="font-semibold">{notification.user.username}</span> {notification.text}
                  </p>
                  <p className="text-xs text-muted-foreground">{notification.time}</p>
                </div>
                <div>
                  {notification.type === "like" && <Heart className="h-5 w-5 text-red-500" />}
                  {notification.type === "comment" && <MessageCircle className="h-5 w-5 text-blue-500" />}
                  {notification.type === "follow" && <UserPlus className="h-5 w-5 text-green-500" />}
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </AuthGuard>
  )
}
