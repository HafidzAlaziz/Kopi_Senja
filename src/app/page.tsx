import Link from 'next/link';
import Image from 'next/image';
import { Testimonials } from '@/components/Testimonials';

import { Button } from '@/components/ui/Button';
import { Section } from '@/components/ui/Section';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Coffee, Wifi, MapPin, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2000&auto=format&fit=crop"
            alt="Coffee Shop Ambience"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container mx-auto px-4 md:px-6 text-center text-white space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-heading leading-tight tracking-tight drop-shadow-lg">
            Nikmati Kehangatan Senja <br className="hidden md:block" />
            dalam Secangkir Kopi
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-light leading-relaxed drop-shadow-md">
            Biji kopi pilihan yang diseduh dengan hati, menemani momen santai dan cerita Anda.
            Rasakan kenikmatan yang otentik di Kopi Senja.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center pt-4">
            <Link href="/menu">
              <Button size="lg" className="text-lg px-8 py-6">
                Lihat Menu Kami
              </Button>
            </Link>
            <Link href="/about">
              <Button variant="outline" size="lg" className="text-lg px-8 py-6 text-white border-white hover:bg-white/20 hover:text-white">
                Tentang Kami
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <Section background="muted">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-primary">Mengapa Kopi Senja?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">Kami tidak hanya menyajikan kopi, tapi juga pengalaman dan kenyamanan bagi setiap pelanggan.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <FeatureCard
            icon={<Coffee className="w-10 h-10 text-primary" />}
            title="Biji Kopi Premium"
            description="Dipetik dari petani lokal terbaik dan diproses dengan standar tinggi untuk rasa yang konsisten."
          />
          <FeatureCard
            icon={<Wifi className="w-10 h-10 text-primary" />}
            title="Tempat Nyaman & WiFi"
            description="Suasana tenang dengan koneksi internet cepat, cocok untuk bekerja (WFC) atau sekadar nongkrong."
          />
          <FeatureCard
            icon={<MapPin className="w-10 h-10 text-primary" />}
            title="Lokasi Strategis"
            description="Mudah dijangkau di pusat kota, menjadi tempat meeting point yang asik bersama teman."
          />
        </div>
      </Section>

      {/* Intro / Highlight Section */}
      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
            <Image
              src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=1000"
              alt="Latte Art"
              fill
              className="object-cover"
            />
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl md:text-5xl font-bold font-heading text-foreground">
              Cerita di Balik <span className="text-primary">Senja</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Bermula dari kecintaan kami terhadap kopi dan senja, kami menciptakan sebuah ruang di mana keduanya bertemu.
              Filosofi kami sederhana: menyajikan kopi yang tulus dan menciptakan ruang yang hangat.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Kami percaya bahwa kopi bukan sekadar minuman, tapi sebuah media untuk memulai percakapan dan menjalin koneksi.
            </p>
            <Link href="/about">
              <Button variant="ghost" className="group text-primary font-bold text-lg p-0 hover:bg-transparent hover:text-primary/80">
                Baca Selengkapnya <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </Section>

      {/* Testimonials Section */}
      <Testimonials />


      <Footer />
    </main>
  );
}


function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="bg-background p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-primary/10 flex flex-col items-center text-center space-y-4">
      <div className="p-4 bg-secondary/30 rounded-full mb-2">
        {icon}
      </div>
      <h3 className="text-xl font-bold font-heading text-foreground">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  )
}
