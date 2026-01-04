import { FolderOpen, Search, Grid3x3, List, Upload, Download, MoreVertical } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";

interface FileItem {
  id: string;
  name: string;
  type: string;
  size: string;
  uploadedBy: string;
  uploadedAt: string;
  thumbnail?: string;
  version?: string;
}

export function ChannelFileHub({ channelId }: { channelId: string }) {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const files: FileItem[] = [
    {
      id: "1",
      name: "Brand Guidelines 2026.pdf",
      type: "PDF",
      size: "2.4 MB",
      uploadedBy: "Dina Kartika",
      uploadedAt: "2 hari lalu",
      version: "v2.0",
    },
    {
      id: "2",
      name: "UI Kit Figma.fig",
      type: "Figma",
      size: "12.8 MB",
      uploadedBy: "Anda Mulyono",
      uploadedAt: "5 hari lalu",
      version: "v3.1",
    },
    {
      id: "3",
      name: "Meeting Notes - Jan 2026.docx",
      type: "Word",
      size: "145 KB",
      uploadedBy: "Budi Santoso",
      uploadedAt: "1 minggu lalu",
    },
    {
      id: "4",
      name: "Design Mockups.zip",
      type: "Archive",
      size: "45.2 MB",
      uploadedBy: "Sarah Adiputra",
      uploadedAt: "1 minggu lalu",
    },
    {
      id: "5",
      name: "Community Banner.png",
      type: "Image",
      size: "3.2 MB",
      uploadedBy: "Dina Kartika",
      uploadedAt: "2 minggu lalu",
    },
    {
      id: "6",
      name: "Presentation Q1.pptx",
      type: "PowerPoint",
      size: "8.5 MB",
      uploadedBy: "Budi Santoso",
      uploadedAt: "3 minggu lalu",
    },
  ];

  const getFileIcon = (type: string) => {
    const colors: Record<string, string> = {
      PDF: "bg-red-100 text-red-600",
      Figma: "bg-purple-100 text-purple-600",
      Word: "bg-blue-100 text-blue-600",
      Archive: "bg-yellow-100 text-yellow-600",
      Image: "bg-green-100 text-green-600",
      PowerPoint: "bg-orange-100 text-orange-600",
    };
    return colors[type] || "bg-gray-100 text-gray-600";
  };

  return (
    <div className="flex flex-col h-full">
      {/* Channel Header */}
      <div className="px-6 py-4 border-b border-[#6b8e7f]/10 bg-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FolderOpen className="w-5 h-5 text-[#6b8e7f]" />
            <div>
              <h2 className="text-[#2d3436]" style={{ fontWeight: 600 }}>File Hub</h2>
              <p className="text-sm text-[#737b7a]">Shared files & resources</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-[#e8ebe6] rounded-lg transition-colors">
              <Search className="w-5 h-5 text-[#737b7a]" />
            </button>
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === "grid" ? "bg-[#6b8e7f]/10 text-[#6b8e7f]" : "hover:bg-[#e8ebe6] text-[#737b7a]"
              }`}
            >
              <Grid3x3 className="w-5 h-5" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-lg transition-colors ${
                viewMode === "list" ? "bg-[#6b8e7f]/10 text-[#6b8e7f]" : "hover:bg-[#e8ebe6] text-[#737b7a]"
              }`}
            >
              <List className="w-5 h-5" />
            </button>
            <Button className="bg-[#6b8e7f] hover:bg-[#5a7769] text-white rounded-lg ml-2">
              <Upload className="w-4 h-4 mr-2" />
              Upload
            </Button>
          </div>
        </div>
      </div>

      {/* Storage Info */}
      <div className="px-6 py-4 bg-[#e8ebe6]/30 border-b border-[#6b8e7f]/10">
        <div className="flex items-center justify-between">
          <div className="text-sm text-[#737b7a]">
            <span className="text-[#6b8e7f]" style={{ fontWeight: 600 }}>12.4 GB</span> dari 20 GB digunakan
          </div>
          <div className="flex-1 max-w-xs mx-4">
            <div className="h-2 bg-white rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[#6b8e7f] to-[#8fa89b] w-[62%]"></div>
            </div>
          </div>
          <span className="text-sm text-[#737b7a]">Level 2</span>
        </div>
      </div>

      {/* Files Display */}
      <div className="flex-1 overflow-y-auto p-6 bg-[#fafaf8]">
        {viewMode === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {files.map((file) => (
              <div
                key={file.id}
                className="bg-white rounded-xl p-4 border border-[#6b8e7f]/10 hover:border-[#6b8e7f]/30 hover:shadow-md transition-all cursor-pointer group"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-12 h-12 rounded-lg ${getFileIcon(file.type)} flex items-center justify-center text-sm`} style={{ fontWeight: 600 }}>
                    {file.type.slice(0, 3)}
                  </div>
                  <button className="opacity-0 group-hover:opacity-100 p-1 hover:bg-[#e8ebe6] rounded transition-all">
                    <MoreVertical className="w-4 h-4 text-[#737b7a]" />
                  </button>
                </div>
                <h3 className="text-sm text-[#2d3436] mb-1 truncate" style={{ fontWeight: 600 }}>
                  {file.name}
                </h3>
                <p className="text-xs text-[#737b7a] mb-3">{file.size}</p>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#737b7a]">{file.uploadedBy}</span>
                  {file.version && (
                    <span className="px-2 py-0.5 bg-[#e8ebe6] text-[#6b8e7f] rounded">
                      {file.version}
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#737b7a] mt-2">{file.uploadedAt}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-[#6b8e7f]/10 overflow-hidden">
            <table className="w-full">
              <thead className="bg-[#e8ebe6]/50 border-b border-[#6b8e7f]/10">
                <tr>
                  <th className="text-left px-6 py-3 text-sm text-[#737b7a]">Name</th>
                  <th className="text-left px-6 py-3 text-sm text-[#737b7a]">Type</th>
                  <th className="text-left px-6 py-3 text-sm text-[#737b7a]">Size</th>
                  <th className="text-left px-6 py-3 text-sm text-[#737b7a]">Uploaded By</th>
                  <th className="text-left px-6 py-3 text-sm text-[#737b7a]">Date</th>
                  <th className="w-12"></th>
                </tr>
              </thead>
              <tbody>
                {files.map((file) => (
                  <tr key={file.id} className="border-b border-[#6b8e7f]/5 hover:bg-[#e8ebe6]/20 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg ${getFileIcon(file.type)} flex items-center justify-center text-xs`} style={{ fontWeight: 600 }}>
                          {file.type.slice(0, 3)}
                        </div>
                        <span className="text-[#2d3436]">{file.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-[#737b7a]">{file.type}</td>
                    <td className="px-6 py-4 text-[#737b7a]">{file.size}</td>
                    <td className="px-6 py-4 text-[#737b7a]">{file.uploadedBy}</td>
                    <td className="px-6 py-4 text-[#737b7a]">{file.uploadedAt}</td>
                    <td className="px-6 py-4">
                      <button className="p-1 hover:bg-[#e8ebe6] rounded transition-colors">
                        <Download className="w-4 h-4 text-[#737b7a]" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
