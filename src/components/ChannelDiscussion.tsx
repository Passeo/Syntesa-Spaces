import { useState } from "react";
import { Hash, Search, Pin, Smile, Paperclip, Send } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

interface Message {
  id: string;
  author: string;
  avatar: string;
  content: string;
  timestamp: string;
  reactions?: { emoji: string; count: number }[];
}

export function ChannelDiscussion({ channelId }: { channelId: string }) {
  const [message, setMessage] = useState("");

  const messages: Message[] = [
    {
      id: "1",
      author: "Sarah Adiputra",
      avatar: "SA",
      content: "Hai semuanya! Saya baru join nih. Senang bisa jadi bagian dari komunitas ini 😊",
      timestamp: "10:24",
      reactions: [{ emoji: "👋", count: 5 }, { emoji: "🎉", count: 3 }],
    },
    {
      id: "2",
      author: "Budi Santoso",
      avatar: "BS",
      content: "Welcome Sarah! Jangan ragu untuk share karya atau tanya-tanya ya",
      timestamp: "10:26",
    },
    {
      id: "3",
      author: "Dina Kartika",
      avatar: "DK",
      content: "Btw, untuk meeting minggu depan sudah ada update belum? Saya lihat di event calendar belum ada detail",
      timestamp: "10:31",
    },
    {
      id: "4",
      author: "Anda Mulyono",
      avatar: "AM",
      content: "Sudah saya update di #events channel! Kita meeting hari Kamis jam 7 malam ya",
      timestamp: "10:35",
      reactions: [{ emoji: "✅", count: 8 }],
    },
    {
      id: "5",
      author: "Sarah Adiputra",
      avatar: "SA",
      content: "Terima kasih! Saya akan prepare dulu resource yang mau saya share",
      timestamp: "10:42",
    },
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Channel Header */}
      <div className="px-6 py-4 border-b border-[#6b8e7f]/10 bg-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Hash className="w-5 h-5 text-[#6b8e7f]" />
            <div>
              <h2 className="text-[#2d3436]" style={{ fontWeight: 600 }}>{channelId}</h2>
              <p className="text-sm text-[#737b7a]">Ruang diskusi umum komunitas</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-[#e8ebe6] rounded-lg transition-colors">
              <Pin className="w-5 h-5 text-[#737b7a]" />
            </button>
            <button className="p-2 hover:bg-[#e8ebe6] rounded-lg transition-colors">
              <Search className="w-5 h-5 text-[#737b7a]" />
            </button>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#fafaf8]">
        {messages.map((msg) => (
          <div key={msg.id} className="flex gap-4 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#6b8e7f] to-[#8fa89b] flex items-center justify-center text-white shrink-0" style={{ fontSize: '0.875rem', fontWeight: 600 }}>
              {msg.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-baseline gap-3 mb-1">
                <span className="text-[#2d3436]" style={{ fontWeight: 600 }}>{msg.author}</span>
                <span className="text-xs text-[#737b7a]">{msg.timestamp}</span>
              </div>
              <p className="text-[#2d3436] leading-relaxed">{msg.content}</p>
              {msg.reactions && (
                <div className="flex gap-2 mt-2">
                  {msg.reactions.map((reaction, index) => (
                    <button
                      key={index}
                      className="flex items-center gap-1 px-2 py-1 rounded-full bg-white border border-[#6b8e7f]/20 hover:border-[#6b8e7f]/40 transition-colors"
                    >
                      <span>{reaction.emoji}</span>
                      <span className="text-xs text-[#737b7a]">{reaction.count}</span>
                    </button>
                  ))}
                  <button className="w-7 h-7 rounded-full bg-white border border-[#6b8e7f]/20 hover:border-[#6b8e7f]/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Smile className="w-4 h-4 text-[#737b7a]" />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Message Input */}
      <div className="px-6 py-4 bg-white border-t border-[#6b8e7f]/10">
        <div className="flex gap-3 items-end">
          <div className="flex-1 bg-[#f4f5f2] rounded-xl border border-[#6b8e7f]/10 focus-within:border-[#6b8e7f]/30 transition-colors">
            <Input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={`Kirim pesan ke #${channelId}`}
              className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 px-4 py-3"
            />
            <div className="flex items-center gap-2 px-3 pb-2">
              <button className="p-1.5 hover:bg-[#e8ebe6] rounded-lg transition-colors">
                <Paperclip className="w-5 h-5 text-[#737b7a]" />
              </button>
              <button className="p-1.5 hover:bg-[#e8ebe6] rounded-lg transition-colors">
                <Smile className="w-5 h-5 text-[#737b7a]" />
              </button>
            </div>
          </div>
          <Button className="bg-[#6b8e7f] hover:bg-[#5a7769] text-white rounded-xl px-6 h-12">
            <Send className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
