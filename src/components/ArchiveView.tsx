import { Archive, Search, Filter, Calendar, FileText, Users, TrendingUp } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

interface ArchiveItem {
  id: string;
  type: "discussion" | "decision" | "milestone" | "document";
  title: string;
  summary: string;
  date: string;
  channel: string;
  participants?: string[];
  attachments?: number;
  importance: "high" | "medium" | "low";
}

export function ArchiveView() {
  const archiveItems: ArchiveItem[] = [
    {
      id: "1",
      type: "decision",
      title: "Keputusan: Struktur Mentorship Program",
      summary: "Komunitas memutuskan untuk meluncurkan mentorship program dengan struktur 1-on-1, dimulai bulan Februari 2026. Program akan match senior dan junior members berdasarkan skills dan interest.",
      date: "6 Jan 2026",
      channel: "#ideas",
      participants: ["Anda Mulyono", "Dina Kartika", "Budi Santoso", "+12 lainnya"],
      importance: "high",
    },
    {
      id: "2",
      type: "milestone",
      title: "Milestone: Komunitas Mencapai Level 2",
      summary: "Design Collective resmi naik ke Level 2 dengan 18 kontributor aktif. Fitur baru yang ter-unlock: 20GB file storage, custom emoji, knowledge base premium.",
      date: "3 Jan 2026",
      channel: "System",
      importance: "high",
    },
    {
      id: "3",
      type: "discussion",
      title: "Diskusi: Redesign Community Identity",
      summary: "Thread panjang tentang refresh visual identity komunitas. Dibahas logo, color palette, dan custom emoji. Sarah dan Dina memimpin diskusi dengan berbagai mockup.",
      date: "28 Des 2025",
      channel: "#general",
      participants: ["Sarah Adiputra", "Dina Kartika", "+8 lainnya"],
      attachments: 15,
      importance: "medium",
    },
    {
      id: "4",
      type: "document",
      title: "Dokumen: Community Guidelines v2.0",
      summary: "Update lengkap community guidelines yang mencakup code of conduct, content policy, dan collaboration best practices. Approved oleh seluruh core team.",
      date: "20 Des 2025",
      channel: "#knowledge-base",
      participants: ["Budi Santoso", "Anda Mulyono"],
      importance: "high",
    },
    {
      id: "5",
      type: "discussion",
      title: "Diskusi: Roadmap 2026",
      summary: "Brainstorming session untuk roadmap komunitas tahun 2026. Fokus pada growth strategy, content creation, dan member engagement initiatives.",
      date: "15 Des 2025",
      channel: "#general",
      participants: ["Dina Kartika", "Budi Santoso", "Anda Mulyono", "+15 lainnya"],
      importance: "high",
    },
    {
      id: "6",
      type: "milestone",
      title: "Milestone: 50 Member Tercapai",
      summary: "Komunitas mencapai milestone 50 active members. Celebration thread dengan appreciation messages dan looking back at our journey.",
      date: "10 Des 2025",
      channel: "System",
      importance: "medium",
    },
  ];

  const typeConfig = {
    discussion: { icon: Users, label: "Discussion", color: "bg-blue-100 text-blue-600" },
    decision: { icon: TrendingUp, label: "Decision", color: "bg-green-100 text-green-600" },
    milestone: { icon: TrendingUp, label: "Milestone", color: "bg-purple-100 text-purple-600" },
    document: { icon: FileText, label: "Document", color: "bg-orange-100 text-orange-600" },
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-6 py-4 border-b border-[#6b8e7f]/10 bg-white">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Archive className="w-5 h-5 text-[#6b8e7f]" />
            <div>
              <h2 className="text-[#2d3436]" style={{ fontWeight: 600 }}>Community Archive</h2>
              <p className="text-sm text-[#737b7a]">Long-term memory & important decisions</p>
            </div>
          </div>
          <button className="p-2 hover:bg-[#e8ebe6] rounded-lg transition-colors">
            <Filter className="w-5 h-5 text-[#737b7a]" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#737b7a]" />
          <Input
            placeholder="Cari di archive komunitas..."
            className="pl-12 bg-[#f4f5f2] border-[#6b8e7f]/10 focus-visible:border-[#6b8e7f]/30"
          />
        </div>
      </div>

      {/* Stats */}
      <div className="px-6 py-4 bg-gradient-to-r from-[#e8ebe6]/30 to-[#f4f5f2] border-b border-[#6b8e7f]/10">
        <div className="grid grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl text-[#6b8e7f]" style={{ fontWeight: 600 }}>124</div>
            <div className="text-xs text-[#737b7a]">Total Items</div>
          </div>
          <div className="text-center">
            <div className="text-2xl text-[#6b8e7f]" style={{ fontWeight: 600 }}>18</div>
            <div className="text-xs text-[#737b7a]">Key Decisions</div>
          </div>
          <div className="text-center">
            <div className="text-2xl text-[#6b8e7f]" style={{ fontWeight: 600 }}>5</div>
            <div className="text-xs text-[#737b7a]">Milestones</div>
          </div>
          <div className="text-center">
            <div className="text-2xl text-[#6b8e7f]" style={{ fontWeight: 600 }}>3mo</div>
            <div className="text-xs text-[#737b7a]">History Span</div>
          </div>
        </div>
      </div>

      {/* Archive Timeline */}
      <div className="flex-1 overflow-y-auto p-6 bg-[#fafaf8]">
        <div className="max-w-4xl mx-auto">
          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-[#6b8e7f]/20"></div>

            {/* Archive Items */}
            <div className="space-y-8">
              {archiveItems.map((item, index) => {
                const TypeIcon = typeConfig[item.type].icon;
                
                return (
                  <div key={item.id} className="relative pl-16">
                    {/* Timeline Dot */}
                    <div
                      className={`absolute left-4 -translate-x-1/2 w-5 h-5 rounded-full border-4 border-[#fafaf8] ${
                        item.importance === "high"
                          ? "bg-[#6b8e7f]"
                          : item.importance === "medium"
                          ? "bg-[#8fa89b]"
                          : "bg-[#b5c4bb]"
                      }`}
                    ></div>

                    {/* Content Card */}
                    <div className="bg-white rounded-xl p-6 border border-[#6b8e7f]/10 hover:border-[#6b8e7f]/30 hover:shadow-md transition-all">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg ${typeConfig[item.type].color}`}>
                            <TypeIcon className="w-5 h-5" />
                          </div>
                          <div>
                            <h3 className="text-lg text-[#2d3436]" style={{ fontWeight: 600 }}>
                              {item.title}
                            </h3>
                            <div className="flex items-center gap-2 text-sm text-[#737b7a] mt-1">
                              <Calendar className="w-4 h-4" />
                              <span>{item.date}</span>
                              <span>•</span>
                              <span>{item.channel}</span>
                            </div>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs ${typeConfig[item.type].color}`}>
                          {typeConfig[item.type].label}
                        </span>
                      </div>

                      <p className="text-[#737b7a] leading-relaxed mb-4">{item.summary}</p>

                      {/* Meta Information */}
                      <div className="flex items-center gap-4 text-sm">
                        {item.participants && (
                          <div className="flex items-center gap-2 text-[#737b7a]">
                            <Users className="w-4 h-4 text-[#6b8e7f]" />
                            <span>{item.participants.join(", ")}</span>
                          </div>
                        )}
                        {item.attachments && (
                          <div className="flex items-center gap-2 text-[#737b7a]">
                            <FileText className="w-4 h-4 text-[#6b8e7f]" />
                            <span>{item.attachments} files</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Load More */}
          <div className="text-center mt-8">
            <Button
              variant="outline"
              className="border-[#6b8e7f]/30 text-[#6b8e7f] hover:bg-[#e8ebe6] rounded-lg"
            >
              Load Earlier Archive
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
