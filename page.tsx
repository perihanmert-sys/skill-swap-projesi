"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Dashboard } from "@/components/views/dashboard"
import { ExploreMarket } from "@/components/views/explore-market"
import { MyListings } from "@/components/views/my-listings"
import { AddListing } from "@/components/views/add-listing"
import { AddRequest } from "@/components/views/add-request"
import { Inbox } from "@/components/views/inbox"
import { ChatDetail } from "@/components/views/chat-detail"
import { SwapRequests } from "@/components/views/swap-requests"
import { ProfileSettings } from "@/components/views/profile-settings"
import { SavedFavorites } from "@/components/views/saved-favorites"

export type ViewType =
  | "dashboard"
  | "explore"
  | "my-listings"
  | "add-listing"
  | "add-request"
  | "inbox"
  | "chat-detail"
  | "swap-requests"
  | "profile"
  | "saved"

export default function Home() {
  const [activeView, setActiveView] = useState<ViewType>("dashboard")
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null)

  const handleOpenChat = (chatId: string) => {
    setSelectedChatId(chatId)
    setActiveView("chat-detail")
  }

  const renderView = () => {
    switch (activeView) {
      case "dashboard":
        return <Dashboard />
      case "explore":
        return <ExploreMarket />
      case "my-listings":
        return <MyListings />
      case "add-listing":
        return <AddListing onSuccess={() => setActiveView("my-listings")} />
      case "add-request":
        return <AddRequest onSuccess={() => setActiveView("explore")} />
      case "inbox":
        return <Inbox onOpenChat={handleOpenChat} />
      case "chat-detail":
        return <ChatDetail chatId={selectedChatId} onBack={() => setActiveView("inbox")} />
      case "swap-requests":
        return <SwapRequests />
      case "profile":
        return <ProfileSettings />
      case "saved":
        return <SavedFavorites />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <main className="flex-1 overflow-auto">{renderView()}</main>
    </div>
  )
}
