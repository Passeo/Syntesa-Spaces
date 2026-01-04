import { Users, Plus, Archive } from "lucide-react";
import { Progress } from "./ui/progress";

interface Community {
  id: string;
  name: string;
  logo: string;
  level: number;
  contributors: number;
  contributorsNeeded: number;
}

export function CommunitySidebar({
  selectedCommunity,
  onSelectCommunity,
}: {
  selectedCommunity: string;
  onSelectCommunity: (id: string) => void;
}) {
  const communities: Community[] = [
    {
      id: "design-collective",
      name: "Design Collective",
      logo: "DC",
      level: 2,
      contributors: 18,
      contributorsNeeded: 30,
    },
    {
      id: "startup-indo",
      name: "Startup Indo",
      logo: "SI",
      level: 1,
      contributors: 7,
      contributorsNeeded: 15,
    },
    {
      id: "writer-space",
      name: "Writer Space",
      logo: "WS",
      level: 3,
      contributors: 42,
      contributorsNeeded: 50,
    },
  ];

  return (
    <div className="w-20 bg-white border-r border-[#6b8e7f]/10 flex flex-col items-center py-6 gap-4">
      {/* Syntesa Logo */}
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#6b8e7f] to-[#8fa89b] flex items-center justify-center mb-2 cursor-pointer hover:shadow-lg transition-shadow">
        <Users className="w-6 h-6 text-white" />
      </div>

      <div className="w-10 h-px bg-[#6b8e7f]/20"></div>

      {/* Communities */}
      <div className="flex flex-col gap-3 flex-1">
        {communities.map((community) => (
          <div key={community.id} className="relative group">
            <button
              onClick={() => onSelectCommunity(community.id)}
              className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                selectedCommunity === community.id
                  ? "bg-[#6b8e7f] text-white shadow-md"
                  : "bg-[#e8ebe6] text-[#6b8e7f] hover:bg-[#dfe6e0]"
              }`}
              style={{ fontWeight: 600 }}
            >
              {community.logo}
            </button>
            
            {/* Tooltip on hover */}
            <div className="absolute left-20 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50">
              <div className="bg-[#2d3436] text-white px-3 py-2 rounded-lg whitespace-nowrap shadow-lg">
                <div className="text-sm mb-1">{community.name}</div>
                <div className="text-xs text-[#b5c4bb]">
                  Level {community.level} • {community.contributors} kontributor
                </div>
                <Progress 
                  value={(community.contributors / community.contributorsNeeded) * 100} 
                  className="h-1 mt-2 bg-[#4a5254]"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Community Button */}
      <button className="w-12 h-12 rounded-xl border-2 border-dashed border-[#6b8e7f]/30 flex items-center justify-center text-[#6b8e7f] hover:bg-[#e8ebe6] transition-colors">
        <Plus className="w-5 h-5" />
      </button>
    </div>
  );
}
