import { Lightbulb, ThumbsUp, MessageSquare, Plus, Filter } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";

interface Idea {
  id: string;
  title: string;
  description: string;
  author: string;
  votes: number;
  comments: number;
  status: "new" | "in-discussion" | "approved" | "implemented";
  createdAt: string;
  tags: string[];
}

export function ChannelIdea({ channelId }: { channelId: string }) {
  const [selectedStatus, setSelectedStatus] = useState<string>("all");

  const ideas: Idea[] = [
    {
      id: "1",
      title: "Community Podcast Series",
      description: "Membuat podcast mingguan yang membahas topik design, workflow, dan interview dengan member. Bisa jadi cara bagus untuk share knowledge dan build community identity.",
      author: "Sarah Adiputra",
      votes: 24,
      comments: 8,
      status: "in-discussion",
      createdAt: "3 hari lalu",
      tags: ["Content", "Community"],
    },
    {
      id: "2",
      title: "Monthly Design Challenge",
      description: "Challenge design bulanan dengan tema tertentu. Winner bisa dapat badge khusus dan karya dipromosikan di channel showcase.",
      author: "Budi Santoso",
      votes: 31,
      comments: 12,
      status: "approved",
      createdAt: "5 hari lalu",
      tags: ["Engagement", "Fun"],
    },
    {
      id: "3",
      title: "Resource Library Revamp",
      description: "Reorganisasi resource library dengan kategorisasi yang lebih baik, tagging system, dan search functionality yang lebih powerful.",
      author: "Dina Kartika",
      votes: 18,
      comments: 5,
      status: "in-discussion",
      createdAt: "1 minggu lalu",
      tags: ["Tools", "Organization"],
    },
    {
      id: "4",
      title: "Mentorship Program",
      description: "Program mentoring dimana senior member bisa mentor junior member. Bisa dalam bentuk 1-on-1 session atau small group.",
      author: "Anda Mulyono",
      votes: 42,
      comments: 15,
      status: "approved",
      createdAt: "1 minggu lalu",
      tags: ["Education", "Community"],
    },
    {
      id: "5",
      title: "Custom Emoji Pack Vol. 2",
      description: "Bikin emoji pack baru yang lebih relate dengan inside jokes dan culture komunitas kita.",
      author: "Sarah Adiputra",
      votes: 15,
      comments: 7,
      status: "new",
      createdAt: "2 hari lalu",
      tags: ["Fun", "Identity"],
    },
  ];

  const statusConfig = {
    new: { label: "New", color: "bg-blue-100 text-blue-600" },
    "in-discussion": { label: "In Discussion", color: "bg-yellow-100 text-yellow-600" },
    approved: { label: "Approved", color: "bg-green-100 text-green-600" },
    implemented: { label: "Implemented", color: "bg-purple-100 text-purple-600" },
  };

  return (
    <div className="flex flex-col h-full">
      {/* Channel Header */}
      <div className="px-6 py-4 border-b border-[#6b8e7f]/10 bg-white">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Lightbulb className="w-5 h-5 text-[#6b8e7f]" />
            <div>
              <h2 className="text-[#2d3436]" style={{ fontWeight: 600 }}>Ideas & Suggestions</h2>
              <p className="text-sm text-[#737b7a]">Voting & collaborative decision making</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-[#e8ebe6] rounded-lg transition-colors">
              <Filter className="w-5 h-5 text-[#737b7a]" />
            </button>
            <Button className="bg-[#6b8e7f] hover:bg-[#5a7769] text-white rounded-lg">
              <Plus className="w-4 h-4 mr-2" />
              Submit Idea
            </Button>
          </div>
        </div>

        {/* Status Filters */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {[
            { value: "all", label: "All Ideas" },
            { value: "new", label: "New" },
            { value: "in-discussion", label: "In Discussion" },
            { value: "approved", label: "Approved" },
            { value: "implemented", label: "Implemented" },
          ].map((status) => (
            <button
              key={status.value}
              onClick={() => setSelectedStatus(status.value)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                selectedStatus === status.value
                  ? "bg-[#6b8e7f] text-white"
                  : "bg-[#e8ebe6] text-[#737b7a] hover:bg-[#dfe6e0]"
              }`}
            >
              {status.label}
            </button>
          ))}
        </div>
      </div>

      {/* Ideas List */}
      <div className="flex-1 overflow-y-auto p-6 bg-[#fafaf8]">
        <div className="max-w-4xl mx-auto space-y-4">
          {ideas.map((idea) => (
            <div
              key={idea.id}
              className="bg-white rounded-xl p-6 border border-[#6b8e7f]/10 hover:border-[#6b8e7f]/30 hover:shadow-md transition-all"
            >
              <div className="flex gap-6">
                {/* Vote Section */}
                <div className="flex flex-col items-center gap-2 shrink-0">
                  <button className="w-12 h-12 rounded-xl border-2 border-[#6b8e7f]/20 hover:border-[#6b8e7f] hover:bg-[#6b8e7f]/5 flex items-center justify-center transition-colors group">
                    <ThumbsUp className="w-5 h-5 text-[#6b8e7f] group-hover:scale-110 transition-transform" />
                  </button>
                  <span className="text-lg text-[#6b8e7f]" style={{ fontWeight: 600 }}>
                    {idea.votes}
                  </span>
                </div>

                {/* Content Section */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg text-[#2d3436]" style={{ fontWeight: 600 }}>
                          {idea.title}
                        </h3>
                        <span
                          className={`px-3 py-1 rounded-full text-xs ${statusConfig[idea.status].color}`}
                        >
                          {statusConfig[idea.status].label}
                        </span>
                      </div>
                      <p className="text-[#737b7a] leading-relaxed mb-4">{idea.description}</p>
                      
                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {idea.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-[#e8ebe6] rounded-full text-xs text-[#737b7a]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Meta Info */}
                      <div className="flex items-center gap-4 text-sm text-[#737b7a]">
                        <span>Oleh {idea.author}</span>
                        <span>•</span>
                        <span>{idea.createdAt}</span>
                        <span>•</span>
                        <button className="flex items-center gap-1 hover:text-[#6b8e7f] transition-colors">
                          <MessageSquare className="w-4 h-4" />
                          <span>{idea.comments} komentar</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State for Filtered Results */}
        {selectedStatus !== "all" && ideas.filter(i => i.status === selectedStatus).length === 0 && (
          <div className="text-center py-16">
            <Lightbulb className="w-16 h-16 text-[#b5c4bb] mx-auto mb-4" />
            <p className="text-[#737b7a] mb-4">No ideas with this status yet</p>
            <Button className="bg-[#6b8e7f] hover:bg-[#5a7769] text-white rounded-lg">
              <Plus className="w-4 h-4 mr-2" />
              Submit First Idea
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
