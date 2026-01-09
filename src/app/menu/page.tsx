"use client";

import * as React from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';

import { cn } from '@/lib/utils';
import { useCart } from '@/context/CartContext';

// Mock Data
const MENU_ITEMS = [
    // Coffee
    {
        id: 1,
        name: 'Kopi Senja Signature',
        description: 'Espresso dengan gula aren asli dan susu fresh milk yang creamy.',
        price: 'Rp 25.000',
        category: 'Coffee',
        image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=800&auto=format&fit=crop'
    },
    {
        id: 2,
        name: 'Americano',
        description: 'Espresso shot dengan air panas, sederhana namun nendang.',
        price: 'Rp 18.000',
        category: 'Coffee',
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop'
    },
    {
        id: 3,
        name: 'Cappuccino',
        description: 'Perpaduan seimbang espresso, susu steamed, dan foam tebal.',
        price: 'Rp 28.000',
        category: 'Coffee',
        image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=800&auto=format&fit=crop'
    },
    {
        id: 4,
        name: 'Caramel Macchiato',
        description: 'Espresso, vanilla syrup, susu, dan topping saus karamel.',
        price: 'Rp 32.000',
        category: 'Coffee',
        image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?q=80&w=800&auto=format&fit=crop'
    },

    // Non-Coffee
    {
        id: 5,
        name: 'Matcha Latte',
        description: 'Premium matcha Jepang dengan susu segar yang manis lembut.',
        price: 'Rp 28.000',
        category: 'Non-Coffee',
        image: 'https://images.unsplash.com/photo-1515825838458-f2a94b20105a?q=80&w=800&auto=format&fit=crop'
    },
    {
        id: 6,
        name: 'Chocolate Senja',
        description: 'Cokelat klasik panas atau dingin, mood booster terbaik.',
        price: 'Rp 26.000',
        category: 'Non-Coffee',
        image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?q=80&w=800&auto=format&fit=crop'
    },

    // Food
    {
        id: 7,
        name: 'Croissant Butter',
        description: 'Pastry renyah berlapis dengan aroma butter yang menggoda.',
        price: 'Rp 22.000',
        category: 'Food',
        image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=800&auto=format&fit=crop'
    },
    {
        id: 8,
        name: 'Cinnamon Roll',
        description: 'Roti gulung kayu manis dengan icing gula yang lembut dan manis.',
        price: 'Rp 20.000',
        category: 'Food',
        image: 'https://images.unsplash.com/photo-1509365465985-25d11c17e812?q=80&w=800&auto=format&fit=crop'
    },
    {
        id: 9,
        name: 'Nasi Goreng Senja',
        description: 'Nasi goreng spesial dengan telur mata sapi dan kerupuk.',
        price: 'Rp 30.000',
        category: 'Food',
        image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=800&auto=format&fit=crop'
    }
];

const CATEGORIES = ['All', 'Coffee', 'Non-Coffee', 'Food'];

// ... (previous code)

export default function MenuPage() {
    const [activeCategory, setActiveCategory] = React.useState('All');
    const { addItem } = useCart();

    const filteredItems = React.useMemo(() => {
        if (activeCategory === 'All') return MENU_ITEMS;
        return MENU_ITEMS.filter(item => item.category === activeCategory);
    }, [activeCategory]);

    const handleAddToCart = (item: typeof MENU_ITEMS[0]) => {
        addItem({
            id: item.id,
            name: item.name,
            price: item.price,
            image: item.image
        });
    };

    return (
        <main className="min-h-screen flex flex-col pt-20">
            <Navbar />

            <Section className="flex-1">
                <div className="text-center mb-12 space-y-4">
                    <h1 className="text-4xl md:text-5xl font-bold font-heading text-primary">Menu Kami</h1>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Temukan berbagai pilihan kopi, minuman segar, dan hidangan lezat yang kami sajikan khusus untuk Anda.
                    </p>
                </div>

                {/* Category Filter */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {CATEGORIES.map((category) => (
                        <Button
                            key={category}
                            variant={activeCategory === category ? 'primary' : 'outline'}
                            onClick={() => setActiveCategory(category)}
                            className="rounded-full min-w-[100px]"
                        >
                            {category}
                        </Button>
                    ))}
                </div>

                {/* Menu Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredItems.map((item) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.2 }}
                                key={item.id}
                                className="group bg-background rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-secondary/20 flex flex-col"
                            >
                                <div className="relative h-64 overflow-hidden">
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-foreground font-bold text-sm shadow-sm">
                                        {item.price}
                                    </div>
                                </div>
                                <div className="p-6 flex flex-col flex-1">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-xs font-bold text-primary uppercase tracking-wider">{item.category}</span>
                                    </div>
                                    <h3 className="text-xl font-bold font-heading mb-2 group-hover:text-primary transition-colors">{item.name}</h3>
                                    <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">
                                        {item.description}
                                    </p>
                                    <Button
                                        onClick={() => handleAddToCart(item)}
                                        variant="outline"
                                        size="sm"
                                        className="w-full mt-auto hover:bg-primary hover:text-white hover:border-primary transition-colors"
                                    >
                                        Tambah ke Keranjang
                                    </Button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </Section>

            <Footer />
        </main>
    );
}
