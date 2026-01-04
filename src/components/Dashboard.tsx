import { useState } from "react";
import { CommunitySidebar } from "./CommunitySidebar";
import { ChannelSidebar } from "./ChannelSidebar";
import { ChannelDiscussion } from "./ChannelDiscussion";
import { ChannelKnowledge } from "./ChannelKnowledge";
import { ChannelFileHub } from "./ChannelFileHub";
import { ChannelEvent } from "./ChannelEvent";
import { ChannelIdea } from "./ChannelIdea";
import { ArchiveView } from "./ArchiveView";
import { CommunityInfo } from "./CommunityInfo";

export type ChannelType = "discussion" | "knowledge" | "files" | "events" | "ideas" | "archive";

export function Dashboard() {
  const [selectedCommunity, setSelectedCommunity] = useState("design-collective");
  const [selectedChannel, setSelectedChannel] = useState<{ id: string; type: ChannelType }>({
    id: "general",
    type: "discussion",
  });
  const [showCommunityInfo, setShowCommunityInfo] = useState(true);

  const renderChannel = () => {
    switch (selectedChannel.type) {
      case "discussion":
        return <ChannelDiscussion channelId={selectedChannel.id} />;
      case "knowledge":
        return <ChannelKnowledge channelId={selectedChannel.id} />;
      case "files":
        return <ChannelFileHub channelId={selectedChannel.id} />;
      case "events":
        return <ChannelEvent channelId={selectedChannel.id} />;
      case "ideas":
        return <ChannelIdea channelId={selectedChannel.id} />;
      case "archive":
        return <ArchiveView />;
      default:
        return <ChannelDiscussion channelId={selectedChannel.id} />;
    }
  };

  return (
    <div className="flex h-screen bg-[#fafaf8] overflow-hidden">
      {/* Community Sidebar */}
      <CommunitySidebar
        selectedCommunity={selectedCommunity}
        onSelectCommunity={setSelectedCommunity}
      />

      {/* Channel Sidebar */}
      <ChannelSidebar
        communityId={selectedCommunity}
        selectedChannel={selectedChannel}
        onSelectChannel={setSelectedChannel}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {renderChannel()}
      </div>

      {/* Community Info Panel (Optional Right Sidebar) */}
      {showCommunityInfo && (
        <CommunityInfo
          communityId={selectedCommunity}
          onClose={() => setShowCommunityInfo(false)}
        />
      )}
    </div>
  );
}
