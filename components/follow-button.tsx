"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { toggleFollow } from "@/lib/users"

interface FollowButtonProps {
  username: string
  initialIsFollowing: boolean
}

export function FollowButton({ username, initialIsFollowing }: FollowButtonProps) {
  const [isFollowing, setIsFollowing] = useState(initialIsFollowing)
  const [loading, setLoading] = useState(false)

  const handleFollow = async () => {
    setLoading(true)
    try {
      await toggleFollow(username)
      setIsFollowing(!isFollowing)
    } catch (error) {
      console.error("Failed to toggle follow:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Button variant={isFollowing ? "outline" : "default"} size="sm" onClick={handleFollow} disabled={loading}>
      {isFollowing ? "Following" : "Follow"}
    </Button>
  )
}
