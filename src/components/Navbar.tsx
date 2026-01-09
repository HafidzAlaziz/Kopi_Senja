"use client";

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Coffee } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

import { useCart } from '@/context/CartContext';
import { CartDrawer } from './shop/CartDrawer';

export function Navbar() {
    const [isOpen, setIsOpen] = React.useState(false);
    const [isScrolled, setIsScrolled] = React.useState(false);
    const { setIsCartOpen, cartCount } = useCart();
    const pathname = usePathname();

    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const links = [
        { href: '/', label: 'Beranda' },
        { href: '/menu', label: 'Menu' },
        { href: '/about', label: 'Tentang Kami' },
        { href: '/contact', label: 'Kontak' },
    ];

    const isHome = pathname === '/';
    const showScrolled = isScrolled || !isHome;

    return (
        <>
            <nav
                className={cn(
                    'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
                    showScrolled
                        ? 'bg-background/80 backdrop-blur-md shadow-sm py-4'
                        : 'bg-transparent py-6'
                )}
            >
                <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="bg-primary p-2 rounded-full text-white group-hover:scale-110 transition-transform">
                            <Coffee size={24} />
                        </div>
                        <span className={cn(
                            "text-2xl font-heading font-bold tracking-tight transition-colors",
                            showScrolled ? "text-foreground" : "text-white"
                        )}>
                            Kopi Senja
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-8">
                        {links.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={cn(
                                    'text-sm font-medium transition-colors',
                                    showScrolled
                                        ? (pathname === link.href ? 'text-primary font-bold' : 'text-muted-foreground hover:text-primary')
                                        : (pathname === link.href ? 'text-white font-bold' : 'text-white/80 hover:text-white')
                                )}
                            >
                                {link.label}
                            </Link>
                        ))}

                        {/* Cart Button */}
                        <button
                            onClick={() => setIsCartOpen(true)}
                            className={cn(
                                "relative p-2 transition-colors hover:scale-110",
                                showScrolled ? "text-foreground hover:text-primary" : "text-white hover:text-white/80"
                            )}
                        >
                            <Menu className="hidden" /> {/* Dummy to keep import valid if needed, replacing below */}
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shopping-bag"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                                    {cartCount}
                                </span>
                            )}
                        </button>

                        <Link href="/menu">
                            <Button size="sm" className="ml-4">
                                Pesan Sekarang
                            </Button>
                        </Link>
                    </div>

                    {/* Mobile Actions */}
                    <div className="flex items-center gap-4 md:hidden">
                        <button
                            onClick={() => setIsCartOpen(true)}
                            className={cn(
                                "relative p-2 transition-colors",
                                showScrolled ? "text-foreground" : "text-white"
                            )}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shopping-bag"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
                                    {cartCount}
                                </span>
                            )}
                        </button>

                        {/* Mobile Toggle */}
                        <button
                            className={cn(
                                "p-2 transition-colors",
                                showScrolled ? "text-foreground" : "text-white"
                            )}
                            onClick={() => setIsOpen(!isOpen)}
                            aria-label="Toggle menu"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="md:hidden bg-background border-b border-border overflow-hidden"
                        >
                            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
                                {links.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className={cn(
                                            'text-base font-medium py-2 transition-colors hover:text-primary',
                                            pathname === link.href ? 'text-primary' : 'text-foreground'
                                        )}
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {link.label}
                                    </Link>
                                ))}
                                <Link href="/menu" onClick={() => setIsOpen(false)}>
                                    <Button className="w-full mt-4">
                                        Pesan Sekarang
                                    </Button>
                                </Link>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>
            <CartDrawer />
        </>
    );
}
