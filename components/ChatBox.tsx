"use client"

import { useState } from "react"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageHeader,
} from "@/components/ui/message"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Send } from "lucide-react"

type ChatMessage = {
  id: number
  name: string
  message: string
  own: boolean
}

function ChatBox() {
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      name: "Pravin",
      message: "Ready?",
      own: false,
    },
    {
      id: 2,
      name: "Sakthi",
      message: "Yep!",
      own: true,
    },
  ])

  const sendMessage = () => {
    if (!message.trim()) return

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: "Sakthi",
        message: message.trim(),
        own: true,
      },
    ])

    setMessage("")
  }

  return (
    <div className="flex h-full w-80 flex-col overflow-hidden border bg-card">
      <div className="border-b px-4 py-3">
        <h2 className="font-semibold">Chat</h2>
        <p className="text-xs text-muted-foreground">Game chat</p>
      </div>

      <div className="flex-1 space-y-4 overflow-y-auto p-4">
        {messages.map((item) => (
          <Message key={item.id} align={item.own ? "end" : "start"}>
            {!item.own && (
              <MessageAvatar>
                <Avatar className="size-8">
                  <AvatarFallback>
                    {item.name.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              </MessageAvatar>
            )}

            <MessageContent>
              <MessageHeader className="text-xs">{item.name}</MessageHeader>

              <Bubble>
                <BubbleContent>{item.message}</BubbleContent>
              </Bubble>
            </MessageContent>
          </Message>
        ))}
      </div>

      <div className="flex gap-2 border-t p-3">
        <Input
          placeholder="Type a message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendMessage()
            }
          }}
        />

        <Button size="icon" onClick={sendMessage}>
          <Send />
        </Button>
      </div>
    </div>
  )
}

export default ChatBox
