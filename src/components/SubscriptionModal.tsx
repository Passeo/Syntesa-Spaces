import { X, Check, Users, Sparkles, Heart, TrendingUp } from "lucide-react";
import { Button } from "./ui/button";

export function SubscriptionModal({ onClose }: { onClose: () => void }) {
  const levels = [
    {
      level: 1,
      contributors: "5 kontributor",
      features: [
        "Diskusi tanpa batas",
        "File sharing 5GB",
        "Emoji dasar",
        "Event calendar",
        "Basic archive",
      ],
      status: "completed",
    },
    {
      level: 2,
      contributors: "15 kontributor",
      features: [
        "Semua fitur Level 1",
        "File sharing 20GB",
        "Emoji kustom komunitas",
        "Knowledge base premium",
        "Idea voting system",
        "Enhanced archive",
      ],
      status: "current",
      currentContributors: 18,
    },
    {
      level: 3,
      contributors: "30 kontributor",
      features: [
        "Semua fitur Level 2",
        "File sharing 100GB",
        "Custom theme komunitas",
        "Unlimited archive",
        "Advanced analytics",
        "Priority support",
        "API access",
      ],
      status: "locked",
      neededContributors: 12,
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden flex flex-col m-4">
        {/* Header */}
        <div className="p-6 border-b border-[#6b8e7f]/10 bg-gradient-to-r from-[#6b8e7f]/5 to-[#8fa89b]/5">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-2xl text-[#2d3436] mb-2" style={{ fontWeight: 600 }}>
                Sistem Langganan Kolektif
              </h2>
              <p className="text-[#737b7a] max-w-2xl leading-relaxed">
                Di Syntesa Spaces, langganan bersifat kolektif. Setiap anggota yang berlangganan 
                meningkatkan level komunitas, dan <strong>semua anggota mendapat manfaat bersama</strong> — 
                bukan hanya yang bayar.
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-[#e8ebe6] rounded-lg transition-colors shrink-0"
            >
              <X className="w-6 h-6 text-[#737b7a]" />
            </button>
          </div>
        </div>

        {/* Key Principles */}
        <div className="px-6 py-4 bg-[#e8ebe6]/30 border-b border-[#6b8e7f]/10">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#6b8e7f] flex items-center justify-center shrink-0">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-sm text-[#2d3436]" style={{ fontWeight: 600 }}>Bersama Lebih Kuat</div>
                <p className="text-xs text-[#737b7a] leading-relaxed">
                  Kontribusi individual memberi manfaat untuk semua
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#6b8e7f] flex items-center justify-center shrink-0">
                <Users className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-sm text-[#2d3436]" style={{ fontWeight: 600 }}>Tanpa Diskriminasi</div>
                <p className="text-xs text-[#737b7a] leading-relaxed">
                  Tidak ada badge "premium" atau status khusus
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#6b8e7f] flex items-center justify-center shrink-0">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-sm text-[#2d3436]" style={{ fontWeight: 600 }}>Progress Transparan</div>
                <p className="text-xs text-[#737b7a] leading-relaxed">
                  Semua bisa lihat kemajuan menuju level berikutnya
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Levels Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid md:grid-cols-3 gap-6">
            {levels.map((tier) => (
              <div
                key={tier.level}
                className={`rounded-xl border p-6 transition-all ${
                  tier.status === "current"
                    ? "border-[#6b8e7f] bg-gradient-to-br from-[#e8ebe6] to-white shadow-lg scale-105"
                    : tier.status === "completed"
                    ? "border-[#6b8e7f]/20 bg-white opacity-75"
                    : "border-[#6b8e7f]/10 bg-white"
                }`}
              >
                {/* Level Badge */}
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`px-4 py-2 rounded-lg ${
                      tier.status === "current"
                        ? "bg-[#6b8e7f] text-white"
                        : tier.status === "completed"
                        ? "bg-[#8fa89b] text-white"
                        : "bg-[#e8ebe6] text-[#737b7a]"
                    }`}
                  >
                    <span style={{ fontWeight: 600 }}>Level {tier.level}</span>
                  </div>
                  {tier.status === "completed" && (
                    <div className="w-6 h-6 rounded-full bg-[#8fa89b] flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                  {tier.status === "current" && (
                    <Sparkles className="w-6 h-6 text-[#6b8e7f]" />
                  )}
                </div>

                {/* Contributors Count */}
                <div className="mb-4">
                  <div className="text-sm text-[#737b7a] mb-1">Target</div>
                  <div className="text-lg text-[#2d3436]" style={{ fontWeight: 600 }}>
                    {tier.contributors}
                  </div>
                  {tier.status === "current" && tier.currentContributors && (
                    <div className="mt-2 text-sm text-[#6b8e7f]">
                      ✓ {tier.currentContributors} kontributor saat ini
                    </div>
                  )}
                  {tier.status === "locked" && tier.neededContributors && (
                    <div className="mt-2 text-sm text-[#737b7a]">
                      Butuh {tier.neededContributors} kontributor lagi
                    </div>
                  )}
                </div>

                {/* Features */}
                <div className="space-y-2 mb-6">
                  {tier.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <Check
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          tier.status === "locked" ? "text-[#b5c4bb]" : "text-[#6b8e7f]"
                        }`}
                      />
                      <span
                        className={`text-sm ${
                          tier.status === "locked" ? "text-[#b5c4bb]" : "text-[#2d3436]"
                        }`}
                      >
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Status Message */}
                {tier.status === "current" && (
                  <div className="p-3 bg-[#6b8e7f]/10 rounded-lg border border-[#6b8e7f]/20">
                    <p className="text-sm text-[#6b8e7f] text-center" style={{ fontWeight: 600 }}>
                      Level Aktif Saat Ini
                    </p>
                  </div>
                )}
                {tier.status === "completed" && (
                  <div className="p-3 bg-[#8fa89b]/10 rounded-lg border border-[#8fa89b]/20">
                    <p className="text-sm text-[#8fa89b] text-center" style={{ fontWeight: 600 }}>
                      ✓ Unlocked
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Pricing Info */}
          <div className="mt-8 p-6 bg-gradient-to-br from-[#e8ebe6] to-[#f4f5f2] rounded-xl border border-[#6b8e7f]/10">
            <h3 className="text-lg text-[#2d3436] mb-3" style={{ fontWeight: 600 }}>
              Bagaimana Cara Berkontribusi?
            </h3>
            <div className="space-y-3 text-sm text-[#737b7a]">
              <p className="flex items-start gap-2">
                <Check className="w-5 h-5 text-[#6b8e7f] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#2d3436]">Kontribusi fleksibel:</strong> Rp 50.000/bulan per member yang berkontribusi
                </span>
              </p>
              <p className="flex items-start gap-2">
                <Check className="w-5 h-5 text-[#6b8e7f] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#2d3436]">Manfaat untuk semua:</strong> Fitur yang ter-unlock dapat diakses oleh seluruh anggota komunitas
                </span>
              </p>
              <p className="flex items-start gap-2">
                <Check className="w-5 h-5 text-[#6b8e7f] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#2d3436]">Transparan:</strong> Progress bar menunjukkan seberapa dekat komunitas dengan level berikutnya
                </span>
              </p>
              <p className="flex items-start gap-2">
                <Check className="w-5 h-5 text-[#6b8e7f] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#2d3436]">Sustainable:</strong> Model ini mendorong pertumbuhan organik dan komitmen jangka panjang
                </span>
              </p>
            </div>
          </div>

          {/* Privacy Note */}
          <div className="mt-4 p-4 bg-[#e8ebe6]/50 rounded-lg border border-[#6b8e7f]/10">
            <p className="text-xs text-[#737b7a] text-center leading-relaxed">
              <strong className="text-[#2d3436]">Catatan Penting:</strong> Figma Make tidak dirancang untuk mengumpulkan data pribadi sensitif atau informasi yang memerlukan keamanan tingkat enterprise. Gunakan untuk kolaborasi komunitas yang sesuai.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-[#6b8e7f]/10 bg-[#fafaf8] flex items-center justify-between">
          <div className="text-sm text-[#737b7a]">
            Komunitas tumbuh bersama, bukan individual
          </div>
          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={onClose}
              className="border-[#6b8e7f]/30 text-[#6b8e7f] hover:bg-[#e8ebe6] rounded-lg"
            >
              Tutup
            </Button>
            <Button className="bg-[#6b8e7f] hover:bg-[#5a7769] text-white rounded-lg">
              Mulai Berkontribusi
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
