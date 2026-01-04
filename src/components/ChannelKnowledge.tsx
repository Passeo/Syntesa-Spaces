import { BookOpen, Search, Pin, Star, Filter, Plus } from "lucide-react";
import { Button } from "./ui/button";

interface KnowledgeItem {
  id: string;
  title: string;
  summary: string;
  author: string;
  category: string;
  pinnedBy: number;
  lastUpdated: string;
}

export function ChannelKnowledge({ channelId }: { channelId: string }) {
  const knowledgeItems: KnowledgeItem[] = [
    {
      id: "1",
      title: "Panduan Design System Komunitas",
      summary: "Dokumentasi lengkap tentang design system yang kita pakai, termasuk color palette, typography, dan component library.",
      author: "Dina Kartika",
      category: "Design",
      pinnedBy: 12,
      lastUpdated: "2 hari lalu",
    },
    {
      id: "2",
      title: "Best Practices untuk Kolaborasi Remote",
      summary: "Kumpulan tips dan tools yang sudah terbukti efektif untuk kerja sama tim secara remote. Termasuk tools komunikasi, manajemen proyek, dan time management.",
      author: "Budi Santoso",
      category: "Workflow",
      pinnedBy: 15,
      lastUpdated: "5 hari lalu",
    },
    {
      id: "3",
      title: "Resource Gratis untuk Designer",
      summary: "List lengkap resource gratis: mockup, icon sets, illustration packs, font, dan tools design yang recommended komunitas.",
      author: "Sarah Adiputra",
      category: "Resources",
      pinnedBy: 23,
      lastUpdated: "1 minggu lalu",
    },
    {
      id: "4",
      title: "Workflow Review & Feedback",
      summary: "Panduan bagaimana cara memberikan dan menerima feedback yang konstruktif. Termasuk template dan contoh real case.",
      author: "Anda Mulyono",
      category: "Collaboration",
      pinnedBy: 8,
      lastUpdated: "3 hari lalu",
    },
  ];

  const categories = ["Semua", "Design", "Workflow", "Resources", "Collaboration"];

  return (
    <div className="flex flex-col h-full">
      {/* Channel Header */}
      <div className="px-6 py-4 border-b border-[#6b8e7f]/10 bg-white">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-[#6b8e7f]" />
            <div>
              <h2 className="text-[#2d3436]" style={{ fontWeight: 600 }}>Knowledge Base</h2>
              <p className="text-sm text-[#737b7a]">Dokumentasi & panduan komunitas</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-[#e8ebe6] rounded-lg transition-colors">
              <Search className="w-5 h-5 text-[#737b7a]" />
            </button>
            <button className="p-2 hover:bg-[#e8ebe6] rounded-lg transition-colors">
              <Filter className="w-5 h-5 text-[#737b7a]" />
            </button>
            <Button className="bg-[#6b8e7f] hover:bg-[#5a7769] text-white rounded-lg">
              <Plus className="w-4 h-4 mr-2" />
              Tambah
            </Button>
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                category === "Semua"
                  ? "bg-[#6b8e7f] text-white"
                  : "bg-[#e8ebe6] text-[#737b7a] hover:bg-[#dfe6e0]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Knowledge Items */}
      <div className="flex-1 overflow-y-auto p-6 bg-[#fafaf8]">
        <div className="max-w-4xl mx-auto space-y-4">
          {knowledgeItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl p-6 border border-[#6b8e7f]/10 hover:border-[#6b8e7f]/30 hover:shadow-md transition-all cursor-pointer"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg text-[#2d3436]" style={{ fontWeight: 600 }}>
                      {item.title}
                    </h3>
                    <span className="px-3 py-1 rounded-full bg-[#e8ebe6] text-xs text-[#6b8e7f]">
                      {item.category}
                    </span>
                  </div>
                  <p className="text-[#737b7a] leading-relaxed mb-4">{item.summary}</p>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-[#737b7a]">Oleh {item.author}</span>
                    <span className="text-[#737b7a]">•</span>
                    <span className="text-[#737b7a]">{item.lastUpdated}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  <Pin className="w-4 h-4 text-[#6b8e7f]" />
                  <span className="text-[#6b8e7f]" style={{ fontWeight: 600 }}>{item.pinnedBy}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
