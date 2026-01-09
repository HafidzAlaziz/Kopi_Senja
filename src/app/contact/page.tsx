"use client";

import * as React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function ContactPage() {
    return (
        <main className="min-h-screen flex flex-col pt-20">
            <Navbar />

            <Section className="pb-8">
                <div className="text-center space-y-4">
                    <h1 className="text-4xl md:text-5xl font-bold font-heading text-primary">Hubungi Kami</h1>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Kami senang mendengar dari Anda. Kritik, saran, atau sekadar sapaan hangat selalu kami nantikan.
                    </p>
                </div>
            </Section>



            <Section background="muted">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <h2 className="text-3xl font-bold font-heading text-foreground">Informasi Kontak</h2>
                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <div className="bg-primary/10 p-3 rounded-full text-primary h-fit">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">Alamat</h3>
                                    <p className="text-muted-foreground">Jl. Senja Utama No. 123, Jakarta Selatan, 12345</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="bg-primary/10 p-3 rounded-full text-primary h-fit">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">Telepon/WhatsApp</h3>
                                    <p className="text-muted-foreground">+62 812-3456-7890</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="bg-primary/10 p-3 rounded-full text-primary h-fit">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">Email</h3>
                                    <p className="text-muted-foreground">hello@kopisenja.com</p>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <div className="bg-primary/10 p-3 rounded-full text-primary h-fit">
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">Jam Operasional</h3>
                                    <p className="text-muted-foreground">Senin - Jumat: 08:00 - 22:00</p>
                                    <p className="text-muted-foreground">Sabtu - Minggu: 09:00 - 23:00</p>
                                </div>
                            </div>
                        </div>

                        {/* Google Maps Embed */}
                        <div className="w-full h-[300px] rounded-2xl overflow-hidden shadow-lg border border-primary/10 relative mt-8">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126907.0866099525!2d106.73365853955078!3d-6.284200508937986!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f1ec2422b9fd%3A0x604133427118680!2sSouth%20Jakarta%2C%20South%20Jakarta%20City%2C%20Jakarta!5e0!3m2!1sen!2sid!4v1708500000000!5m2!1sen!2sid"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                className="grayscale hover:grayscale-0 transition-all duration-500"
                            ></iframe>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-primary/5 relative overflow-hidden">
                        {/* Decorative top border */}
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/40 via-primary to-primary/40"></div>

                        <h2 className="text-3xl font-bold font-heading text-foreground mb-2">Kirim Pesan</h2>
                        <p className="text-muted-foreground mb-8">Silakan isi formulir di bawah ini untuk menghubungi kami.</p>

                        <ContactForm />
                    </div>
                </div>
            </Section>

            <Footer />
        </main>
    );
}

function ContactForm() {
    const [isLoading, setIsLoading] = React.useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setIsLoading(true);

        const form = e.currentTarget;
        const name = (form.elements.namedItem('name') as HTMLInputElement).value;
        const email = (form.elements.namedItem('email') as HTMLInputElement).value;
        const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value;

        // Simulate network delay for better UX
        await new Promise(resolve => setTimeout(resolve, 1000));

        const phoneNumber = "6281234567890"; // Replace with actual number
        const text = `Halo Kopi Senja, saya ${name} (${email}).%0A%0A${message}`;

        window.open(`https://wa.me/${phoneNumber}?text=${text}`, '_blank');
        setIsLoading(false);
        form.reset();
    }

    return (
        <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-2">
                <label htmlFor="name" className="text-sm font-semibold text-foreground/80 tracking-wide">Nama Lengkap</label>
                <input
                    id="name"
                    name="name"
                    required
                    type="text"
                    className="w-full px-5 py-3 bg-secondary/10 border border-primary/10 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-muted-foreground/50"
                    placeholder="Masukkan nama Anda"
                />
            </div>

            <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-semibold text-foreground/80 tracking-wide">Email</label>
                <input
                    id="email"
                    name="email"
                    required
                    type="email"
                    className="w-full px-5 py-3 bg-secondary/10 border border-primary/10 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-muted-foreground/50"
                    placeholder="nama@email.com"
                />
            </div>

            <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-semibold text-foreground/80 tracking-wide">Pesan</label>
                <textarea
                    id="message"
                    name="message"
                    required
                    className="w-full px-5 py-3 bg-secondary/10 border border-primary/10 rounded-xl min-h-[150px] resize-none focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-muted-foreground/50"
                    placeholder="Tulis pesan Anda di sini..."
                ></textarea>
            </div>

            <Button type="submit" disabled={isLoading} className="w-full h-12 text-base font-semibold shadow-lg hover:shadow-primary/25 transition-all hover:-translate-y-1">
                {isLoading ? 'Mengirim...' : 'Kirim Pesan'}
            </Button>
        </form>
    );
}
