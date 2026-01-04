import { Button } from "./ui/button";
import { Users, Heart, Package, Archive, ArrowRight, Check } from "lucide-react";

export function LandingPage({ onGetStarted }: { onGetStarted: () => void }) {
  return (
    <div className="min-h-screen bg-[#fafaf8]">
      {/* Navigation */}
      <nav className="border-b border-[#6b8e7f]/10 bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#6b8e7f] to-[#8fa89b] flex items-center justify-center">
              <Users className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl text-[#2d3436]" style={{ fontWeight: 600 }}>Syntesa Spaces</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-[#2d3436] hover:text-[#6b8e7f] transition-colors px-4 py-2">
              Cara Kerja
            </button>
            <button className="text-[#2d3436] hover:text-[#6b8e7f] transition-colors px-4 py-2">
              Fitur
            </button>
            <Button
              onClick={onGetStarted}
              className="bg-[#6b8e7f] hover:bg-[#5a7769] text-white rounded-xl px-6"
            >
              Masuk
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-block px-4 py-2 bg-[#e8ebe6] rounded-full">
              <span className="text-sm text-[#6b8e7f]">Komunitas yang Lebih Berarti</span>
            </div>
            <h1 className="text-5xl leading-tight text-[#2d3436]" style={{ fontWeight: 600 }}>
              Bangun Komunitas,<br />Bukan Sekadar Chat
            </h1>
            <p className="text-xl text-[#737b7a] leading-relaxed">
              Syntesa Spaces adalah ruang digital di mana komunitas membangun identitas, 
              kolaborasi, dan nilai bersama.
            </p>
            <div className="flex gap-4">
              <Button
                onClick={onGetStarted}
                className="bg-[#6b8e7f] hover:bg-[#5a7769] text-white rounded-xl px-8 py-6 shadow-lg shadow-[#6b8e7f]/20"
              >
                Buat Space <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                variant="outline"
                className="border-[#6b8e7f]/30 text-[#6b8e7f] hover:bg-[#e8ebe6] rounded-xl px-8 py-6"
              >
                Lihat Cara Kerja
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-[#6b8e7f]/10 to-[#8fa89b]/5 rounded-3xl"></div>
            <img
              src="https://images.unsplash.com/photo-1625246433906-6cfa33544b31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBnYXRoZXJpbmd8ZW58MXx8fHwxNzY3NTA0MjQ0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Community gathering"
              className="rounded-3xl shadow-2xl w-full h-[500px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Key Value Section */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-[#2d3436] mb-4" style={{ fontWeight: 600 }}>
              Mengapa Syntesa Spaces?
            </h2>
            <p className="text-xl text-[#737b7a]">
              Dirancang untuk komunitas yang ingin tumbuh bersama
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-8 rounded-2xl bg-gradient-to-br from-[#e8ebe6] to-[#f4f5f2] border border-[#6b8e7f]/10">
              <div className="w-12 h-12 rounded-xl bg-[#6b8e7f] flex items-center justify-center mb-4">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl text-[#2d3436] mb-3" style={{ fontWeight: 600 }}>
                Langganan Kolektif
              </h3>
              <p className="text-[#737b7a]">
                Setiap anggota yang berlangganan meningkatkan level komunitas. Semua mendapat manfaat bersama.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-gradient-to-br from-[#e8ebe6] to-[#f4f5f2] border border-[#6b8e7f]/10">
              <div className="w-12 h-12 rounded-xl bg-[#6b8e7f] flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl text-[#2d3436] mb-3" style={{ fontWeight: 600 }}>
                Identitas Komunitas
              </h3>
              <p className="text-[#737b7a]">
                Emoji kustom, tema visual, dan badge yang merefleksikan budaya komunitas Anda.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-gradient-to-br from-[#e8ebe6] to-[#f4f5f2] border border-[#6b8e7f]/10">
              <div className="w-12 h-12 rounded-xl bg-[#6b8e7f] flex items-center justify-center mb-4">
                <Package className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl text-[#2d3436] mb-3" style={{ fontWeight: 600 }}>
                Tools & Storage Bersama
              </h3>
              <p className="text-[#737b7a]">
                Kalender event, file hub, voting, dan knowledge base yang dapat diakses semua orang.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-gradient-to-br from-[#e8ebe6] to-[#f4f5f2] border border-[#6b8e7f]/10">
              <div className="w-12 h-12 rounded-xl bg-[#6b8e7f] flex items-center justify-center mb-4">
                <Archive className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl text-[#2d3436] mb-3" style={{ fontWeight: 600 }}>
                Arsip Jangka Panjang
              </h3>
              <p className="text-[#737b7a]">
                Diskusi penting dan keputusan tersimpan rapi sebagai memori komunitas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-gradient-to-br from-[#fafaf8] to-[#e8ebe6]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-[#2d3436] mb-4" style={{ fontWeight: 600 }}>
              Cara Kerjanya
            </h2>
            <p className="text-xl text-[#737b7a]">
              Empat langkah untuk membangun komunitas yang lebih kuat
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Buat Community Space",
                description: "Mulai dengan membuat ruang untuk komunitas Anda",
              },
              {
                step: "2",
                title: "Anggota Berlangganan Bersama",
                description: "Setiap langganan meningkatkan level komunitas",
              },
              {
                step: "3",
                title: "Community Level Naik",
                description: "Progress bar menunjukkan kemajuan bersama",
              },
              {
                step: "4",
                title: "Fitur Terbuka untuk Semua",
                description: "Semua anggota menikmati fitur yang ter-unlock",
              },
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="bg-white p-8 rounded-2xl border border-[#6b8e7f]/10 shadow-lg h-full">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#6b8e7f] to-[#8fa89b] flex items-center justify-center mb-4 text-white" style={{ fontSize: '1.25rem', fontWeight: 600 }}>
                    {item.step}
                  </div>
                  <h3 className="text-xl text-[#2d3436] mb-3" style={{ fontWeight: 600 }}>
                    {item.title}
                  </h3>
                  <p className="text-[#737b7a]">{item.description}</p>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ArrowRight className="w-8 h-8 text-[#6b8e7f]/30" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl text-[#2d3436] mb-4" style={{ fontWeight: 600 }}>
              Sistem Level Komunitas
            </h2>
            <p className="text-xl text-[#737b7a]">
              Semakin banyak yang berlangganan, semakin banyak fitur yang terbuka
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                level: "Level 1",
                contributors: "5 kontributor",
                features: ["Diskusi tanpa batas", "File sharing 5GB", "Emoji dasar"],
              },
              {
                level: "Level 2",
                contributors: "15 kontributor",
                features: ["Semua fitur Level 1", "File sharing 20GB", "Emoji kustom", "Event calendar", "Knowledge base"],
                highlight: true,
              },
              {
                level: "Level 3",
                contributors: "30+ kontributor",
                features: ["Semua fitur Level 2", "File sharing 100GB", "Tema kustom", "Arsip unlimited", "Priority support"],
              },
            ].map((tier, index) => (
              <div
                key={index}
                className={`p-8 rounded-2xl border ${
                  tier.highlight
                    ? "border-[#6b8e7f] bg-gradient-to-br from-[#e8ebe6] to-white shadow-xl"
                    : "border-[#6b8e7f]/20 bg-white"
                }`}
              >
                <h3 className="text-2xl text-[#2d3436] mb-2" style={{ fontWeight: 600 }}>
                  {tier.level}
                </h3>
                <p className="text-[#6b8e7f] mb-6">{tier.contributors}</p>
                <ul className="space-y-3">
                  {tier.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-[#6b8e7f] shrink-0 mt-0.5" />
                      <span className="text-[#737b7a]">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-[#6b8e7f] to-[#8fa89b]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl text-white mb-6" style={{ fontWeight: 600 }}>
            Siap Membangun Komunitas Anda?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Mulai gratis dan tumbuh bersama komunitas Anda
          </p>
          <Button
            onClick={onGetStarted}
            className="bg-white text-[#6b8e7f] hover:bg-[#fafaf8] rounded-xl px-10 py-6 shadow-xl"
          >
            Buat Space Sekarang <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2d3436] py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#6b8e7f] to-[#8fa89b] flex items-center justify-center">
                  <Users className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg text-white" style={{ fontWeight: 600 }}>Syntesa Spaces</span>
              </div>
              <p className="text-[#b5c4bb]">
                Komunitas yang lebih berarti
              </p>
            </div>
            <div>
              <h4 className="text-white mb-4">Produk</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-[#b5c4bb] hover:text-white transition-colors">Fitur</a></li>
                <li><a href="#" className="text-[#b5c4bb] hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="text-[#b5c4bb] hover:text-white transition-colors">Roadmap</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white mb-4">Sumber Daya</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-[#b5c4bb] hover:text-white transition-colors">Dokumentasi</a></li>
                <li><a href="#" className="text-[#b5c4bb] hover:text-white transition-colors">Panduan</a></li>
                <li><a href="#" className="text-[#b5c4bb] hover:text-white transition-colors">Blog</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white mb-4">Perusahaan</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-[#b5c4bb] hover:text-white transition-colors">Tentang</a></li>
                <li><a href="#" className="text-[#b5c4bb] hover:text-white transition-colors">Kontak</a></li>
                <li><a href="#" className="text-[#b5c4bb] hover:text-white transition-colors">Privacy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-[#6b8e7f]/20 mt-12 pt-8 text-center text-[#b5c4bb]">
            <p>© 2026 Syntesa Spaces. Dibuat dengan ❤️ untuk komunitas.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
