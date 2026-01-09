import Image from 'next/image';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Section } from '@/components/ui/Section';

export default function AboutPage() {
    return (
        <main className="min-h-screen flex flex-col pt-20">
            <Navbar />

            {/* Header */}
            <Section className="pb-8">
                <div className="text-center space-y-4">
                    <h1 className="text-4xl md:text-5xl font-bold font-heading text-primary">Tentang Kami</h1>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Lebih dari sekadar kedai kopi, ini adalah tentang rasa, cerita, dan kebersamaan.
                    </p>
                </div>
            </Section>

            {/* Story Section */}
            <Section background="muted">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-lg">
                        <Image
                            src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1000&auto=format&fit=crop"
                            alt="Barista brewing coffee"
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold font-heading text-foreground">Awal Mula Senja</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Kopi Senja lahir dari sebuah mimpi sederhana: menciptakan tempat di mana orang bisa melupakan sejenak hiruk-pikuk kota dan menikmati momen ketenangan.
                        </p>
                        <p className="text-muted-foreground leading-relaxed">
                            Kami memulai perjalanan ini pada tahun 2020, di sebuah sudut kecil kota. Dengan semangat menyajikan biji kopi lokal terbaik, kami perlahan tumbuh menjadi rumah kedua bagi banyak penikmat kopi. Bagi kami, setiap cangkir kopi memiliki cerita, dan kami ingin menjadi bagian dari cerita Anda.
                        </p>
                    </div>
                </div>
            </Section>

            {/* Values Section */}
            <Section>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center md:flex-row-reverse">
                    <div className="space-y-6 order-2 md:order-1">
                        <h2 className="text-3xl font-bold font-heading text-foreground">Filosofi Kami</h2>
                        <ul className="space-y-4">
                            <li className="flex gap-4">
                                <div className="w-12 h-12 rounded-full bg-secondary text-primary flex items-center justify-center font-bold text-xl shrink-0">1</div>
                                <div>
                                    <h3 className="font-bold text-lg">Kualitas Tanpa Kompromi</h3>
                                    <p className="text-muted-foreground text-sm">Kami hanya menggunakan biji kopi pilihan (Grade 1) yang disangrai dengan presisi.</p>
                                </div>
                            </li>
                            <li className="flex gap-4">
                                <div className="w-12 h-12 rounded-full bg-secondary text-primary flex items-center justify-center font-bold text-xl shrink-0">2</div>
                                <div>
                                    <h3 className="font-bold text-lg">Dukungan Petani Lokal</h3>
                                    <p className="text-muted-foreground text-sm">Kami bermitra langsung dengan petani kopi lokal untuk memastikan kesejahteraan mereka.</p>
                                </div>
                            </li>
                            <li className="flex gap-4">
                                <div className="w-12 h-12 rounded-full bg-secondary text-primary flex items-center justify-center font-bold text-xl shrink-0">3</div>
                                <div>
                                    <h3 className="font-bold text-lg">Ramah Lingkungan</h3>
                                    <p className="text-muted-foreground text-sm">Kami meminimalisir penggunaan plastik dan mendaur ulang ampas kopi.</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                    <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-lg order-1 md:order-2">
                        <Image
                            src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=1000&auto=format&fit=crop"
                            alt="Coffee beans detail"
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>
            </Section>

            <Footer />
        </main>
    );
}
