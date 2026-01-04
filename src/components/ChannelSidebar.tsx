import { MessageSquare, BookOpen, FolderOpen, Calendar, Lightbulb, Archive, ChevronDown, Hash, Lock, Plus } from "lucide-react";
import { Progress } from "./ui/progress";
import type { ChannelType } from "./Dashboard";
import { useState } from "react";
import { SubscriptionModal } from "./SubscriptionModal";

interface Channel {
  id: string;
  name: string;
  type: ChannelType;
  icon: any;
  unread?: number;
  locked?: boolean;
}

export function ChannelSidebar({
  communityId,
  selectedChannel,
  onSelectChannel,
}: {
  communityId: string;
  selectedChannel: { id: string; type: ChannelType };
  onSelectChannel: (channel: { id: string; type: ChannelType }) => void;
}) {
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);

  // Mock data - would come from props/context in real app
  const communityData = {
    name: "Design Collective",
    level: 2,
    contributors: 18,
    contributorsNeeded: 30,
    description: "Komunitas desainer dan kreator",
  };

  const channels: Channel[] = [
    { id: "general", name: "general", type: "discussion", icon: MessageSquare },
    { id: "introductions", name: "introductions", type: "discussion", icon: MessageSquare, unread: 3 },
    { id: "random", name: "random", type: "discussion", icon: MessageSquare },
    { id: "knowledge-base", name: "knowledge-base", type: "knowledge", icon: BookOpen },
    { id: "resources", name: "resources", type: "files", icon: FolderOpen },
    { id: "events", name: "events", type: "events", icon: Calendar },
    { id: "ideas", name: "ideas", type: "ideas", icon: Lightbulb },
    { id: "advanced-workshop", name: "advanced-workshop", type: "discussion", icon: MessageSquare, locked: true },
  ];

  const progress = (communityData.contributors / communityData.contributorsNeeded) * 100;

  return (
    <>
      <div className="w-64 bg-white border-r border-[#6b8e7f]/10 flex flex-col">
        {/* Community Header */}
        <div className="p-4 border-b border-[#6b8e7f]/10">
          <button className="w-full flex items-center justify-between hover:bg-[#e8ebe6] rounded-lg p-2 transition-colors">
            <h2 className="text-[#2d3436]" style={{ fontWeight: 600 }}>{communityData.name}</h2>
            <ChevronDown className="w-4 h-4 text-[#737b7a]" />
          </button>

          {/* Community Level Progress */}
          <div 
            className="mt-4 p-3 rounded-xl bg-gradient-to-br from-[#e8ebe6] to-[#f4f5f2] border border-[#6b8e7f]/10 cursor-pointer hover:border-[#6b8e7f]/30 transition-colors"
            onClick={() => setShowSubscriptionModal(true)}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-[#6b8e7f]" style={{ fontWeight: 600 }}>Level {communityData.level}</span>
              <span className="text-xs text-[#737b7a]">
                {communityData.contributors}/{communityData.contributorsNeeded}
              </span>
            </div>
            <Progress value={progress} className="h-2 bg-white" />
            <p className="text-xs text-[#737b7a] mt-2">
              {communityData.contributors} anggota berkontribusi
            </p>
          </div>
        </div>

        {/* Channels List */}
        <div className="flex-1 overflow-y-auto p-3">
          <div className="mb-4">
            <div className="flex items-center justify-between px-2 py-2">
              <span className="text-xs text-[#737b7a] uppercase tracking-wide">Channels</span>
              <button className="text-[#6b8e7f] hover:bg-[#e8ebe6] rounded p-1">
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-1">
              {channels.map((channel) => {
                const isSelected = selectedChannel.id === channel.id;
                const Icon = channel.icon;

                return (
                  <button
                    key={channel.id}
                    onClick={() => !channel.locked && onSelectChannel({ id: channel.id, type: channel.type })}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                      isSelected
                        ? "bg-[#6b8e7f]/10 text-[#6b8e7f]"
                        : channel.locked
                        ? "text-[#b5c4bb] cursor-not-allowed"
                        : "text-[#737b7a] hover:bg-[#e8ebe6]"
                    }`}
                    disabled={channel.locked}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="flex-1 text-left truncate">{channel.name}</span>
                    {channel.locked && <Lock className="w-3 h-3" />}
                    {channel.unread && !isSelected && (
                      <span className="bg-[#6b8e7f] text-white text-xs rounded-full px-2 py-0.5">
                        {channel.unread}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Archive */}
          <div className="mt-6">
            <div className="px-2 py-2">
              <span className="text-xs text-[#737b7a] uppercase tracking-wide">Arsip</span>
            </div>
            <button
              onClick={() => onSelectChannel({ id: "archive", type: "archive" })}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                selectedChannel.type === "archive"
                  ? "bg-[#6b8e7f]/10 text-[#6b8e7f]"
                  : "text-[#737b7a] hover:bg-[#e8ebe6]"
              }`}
            >
              <Archive className="w-4 h-4" />
              <span>Community Archive</span>
            </button>
          </div>
        </div>

        {/* User Profile Footer */}
        <div className="p-3 border-t border-[#6b8e7f]/10">
          <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-[#e8ebe6] cursor-pointer transition-colors">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#6b8e7f] to-[#8fa89b] flex items-center justify-center text-white text-sm" style={{ fontWeight: 600 }}>
              AM
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm text-[#2d3436] truncate">Anda Mulyono</div>
              <div className="text-xs text-[#737b7a] truncate">Kontributor</div>
            </div>
          </div>
        </div>
      </div>
      
      {showSubscriptionModal && (
        <SubscriptionModal onClose={() => setShowSubscriptionModal(false)} />
      )}
    </>
  );
}
