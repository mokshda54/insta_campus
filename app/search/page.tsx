import { AuthGuard } from "@/components/auth-guard"
import { Navbar } from "@/components/navbar"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

export default function SearchPage() {
  return (
    <AuthGuard>
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container max-w-2xl mx-auto py-6 px-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input type="search" placeholder="Search users, posts..." className="pl-10" />
          </div>
          <div className="mt-8 text-center text-muted-foreground">
            <p>Search for users and posts</p>
          </div>
        </main>
      </div>
    </AuthGuard>
  )
}
