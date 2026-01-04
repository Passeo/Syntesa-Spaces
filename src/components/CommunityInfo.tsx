import { X, Users, TrendingUp, Award, Sparkles, Lock, Check } from "lucide-react";
import { Progress } from "./ui/progress";
import { Button } from "./ui/button";
import { useState } from "react";
import { SubscriptionModal } from "./SubscriptionModal";

export function CommunityInfo({
  communityId,
  onClose,
}: {
  communityId: string;
  onClose: () => void;
}) {
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);

  // Mock data
  const communityData = {
    name: "Design Collective",
    level: 2,
    contributors: 18,
    contributorsNeeded: 30,
    totalMembers: 52,
    description: "Komunitas desainer dan kreator yang fokus pada kolaborasi dan pembelajaran bersama.",
  };

  const customEmojis = [
    { name: "design-thinking", emoji: "🎨" },
    { name: "coffee-break", emoji: "☕" },
    { name: "inspired", emoji: "✨" },
    { name: "gg", emoji: "🎯" },
    { name: "mind-blown", emoji: "🤯" },
    { name: "celebrate", emoji: "🎉" },
  ];

  const milestones = [
    { id: "1", title: "Mencapai 50 members", date: "10 Des 2025", icon: Users },
    { id: "2", title: "Level 2 Unlocked", date: "3 Jan 2026", icon: TrendingUp },
    { id: "3", title: "1000+ messages", date: "15 Des 2025", icon: Sparkles },
  ];

  const upcomingFeatures = [
    { name: "Custom themes", level: 3, locked: true },
    { name: "100GB storage", level: 3, locked: true },
    { name: "Advanced analytics", level: 3, locked: true },
    { name: "Priority support", level: 3, locked: true },
  ];

  const progress = (communityData.contributors / communityData.contributorsNeeded) * 100;

  return (
    <>
      <div className="w-80 bg-white border-l border-[#6b8e7f]/10 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-[#6b8e7f]/10 flex items-center justify-between">
          <h3 className="text-[#2d3436]" style={{ fontWeight: 600 }}>Community Info</h3>
          <button
            onClick={onClose}
            className="p-1 hover:bg-[#e8ebe6] rounded transition-colors"
          >
            <X className="w-5 h-5 text-[#737b7a]" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {/* Community Level */}
          <div className="p-4 border-b border-[#6b8e7f]/10">
            <div className="bg-gradient-to-br from-[#6b8e7f] to-[#8fa89b] rounded-xl p-6 text-white mb-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm opacity-90">Community Level</span>
                <Award className="w-5 h-5" />
              </div>
              <div className="text-3xl mb-2" style={{ fontWeight: 600 }}>Level {communityData.level}</div>
              <div className="text-sm opacity-90 mb-4">
                {communityData.contributors} dari {communityData.totalMembers} members berkontribusi
              </div>
              <Progress value={progress} className="h-2 bg-white/20" />
              <div className="flex justify-between text-xs opacity-75 mt-2">
                <span>{communityData.contributors} kontributor</span>
                <span>Target: {communityData.contributorsNeeded}</span>
              </div>
            </div>
            <Button
              onClick={() => setShowSubscriptionModal(true)}
              className="w-full bg-[#6b8e7f] hover:bg-[#5a7769] text-white rounded-lg"
            >
              Lihat Benefits & Pricing
            </Button>
          </div>

          {/* About */}
          <div className="p-4 border-b border-[#6b8e7f]/10">
            <h4 className="text-sm text-[#737b7a] mb-3 uppercase tracking-wide">About</h4>
            <p className="text-sm text-[#2d3436] leading-relaxed">{communityData.description}</p>
            <div className="flex items-center gap-4 mt-4 text-sm">
              <div>
                <div className="text-lg text-[#6b8e7f]" style={{ fontWeight: 600 }}>
                  {communityData.totalMembers}
                </div>
                <div className="text-xs text-[#737b7a]">Members</div>
              </div>
              <div className="w-px h-8 bg-[#6b8e7f]/20"></div>
              <div>
                <div className="text-lg text-[#6b8e7f]" style={{ fontWeight: 600 }}>
                  {communityData.contributors}
                </div>
                <div className="text-xs text-[#737b7a]">Contributors</div>
              </div>
            </div>
          </div>

          {/* Custom Emojis */}
          <div className="p-4 border-b border-[#6b8e7f]/10">
            <h4 className="text-sm text-[#737b7a] mb-3 uppercase tracking-wide">
              Community Emojis
            </h4>
            <div className="grid grid-cols-6 gap-2">
              {customEmojis.map((emoji) => (
                <button
                  key={emoji.name}
                  className="aspect-square rounded-lg bg-[#e8ebe6] hover:bg-[#dfe6e0] flex items-center justify-center text-2xl transition-colors"
                  title={emoji.name}
                >
                  {emoji.emoji}
                </button>
              ))}
            </div>
          </div>

          {/* Milestones */}
          <div className="p-4 border-b border-[#6b8e7f]/10">
            <h4 className="text-sm text-[#737b7a] mb-3 uppercase tracking-wide">
              Milestones
            </h4>
            <div className="space-y-3">
              {milestones.map((milestone) => {
                const Icon = milestone.icon;
                return (
                  <div
                    key={milestone.id}
                    className="flex items-start gap-3 p-3 bg-[#e8ebe6]/50 rounded-lg"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#6b8e7f]/10 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-[#6b8e7f]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm text-[#2d3436]" style={{ fontWeight: 600 }}>
                        {milestone.title}
                      </div>
                      <div className="text-xs text-[#737b7a]">{milestone.date}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Upcoming Features */}
          <div className="p-4">
            <h4 className="text-sm text-[#737b7a] mb-3 uppercase tracking-wide">
              Unlock Next (Level 3)
            </h4>
            <div className="space-y-2">
              {upcomingFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-[#f4f5f2] rounded-lg"
                >
                  <div className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-[#b5c4bb]" />
                    <span className="text-sm text-[#737b7a]">{feature.name}</span>
                  </div>
                  <span className="text-xs text-[#b5c4bb]">Level {feature.level}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-[#6b8e7f]/5 border border-[#6b8e7f]/20 rounded-lg">
              <p className="text-xs text-[#737b7a] text-center">
                Butuh {communityData.contributorsNeeded - communityData.contributors} kontributor lagi untuk unlock Level 3
              </p>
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
