import Link from 'next/link';
import { Coffee, Instagram, Facebook, Phone } from 'lucide-react';

export function Footer() {
    return (
        <footer className="bg-secondary/30 pt-16 pb-8">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    {/* Brand */}
                    <div className="col-span-1 md:col-span-2">
                        <Link href="/" className="flex items-center gap-2 mb-4 group">
                            <div className="bg-primary p-2 rounded-full text-white group-hover:scale-110 transition-transform">
                                <Coffee size={24} />
                            </div>
                            <span className="text-2xl font-heading font-bold text-foreground tracking-tight">
                                Kopi Senja
                            </span>
                        </Link>
                        <p className="text-muted-foreground text-sm leading-relaxed max-w-sm">
                            Menghadirkan kehangatan dalam setiap cangkir. Kopi Senja tempat ternyaman untuk berbagi cerita dan rasa.
                        </p>
                    </div>

                    {/* Links */}
                    <div>
                        <h3 className="font-heading font-bold mb-4">Navigasi</h3>
                        <ul className="flex flex-col gap-2">
                            <li><Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">Beranda</Link></li>
                            <li><Link href="/menu" className="text-sm text-muted-foreground hover:text-primary transition-colors">Menu Kami</Link></li>
                            <li><Link href="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">Tentang Kami</Link></li>
                            <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">Kontak</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="font-heading font-bold mb-4">Hubungi Kami</h3>
                        <ul className="flex flex-col gap-3">
                            <li className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Instagram size={16} /> @kopisenja.id
                            </li>
                            <li className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Facebook size={16} /> Kopi Senja Official
                            </li>
                            <li className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Phone size={16} /> +62 812-3456-7890
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-secondary-foreground/10 pt-8 flex items-center justify-center">
                    <p className="text-xs text-muted-foreground text-center">
                        &copy; {new Date().getFullYear()} Kedai Kopi Senja. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
