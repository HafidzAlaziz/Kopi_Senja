"use client";

import { motion } from 'framer-motion';
import { Section } from '@/components/ui/Section';

const testimonials = [
    {
        name: "Sarah W.",
        role: "Coffee Lover",
        content: "Tempatnya super cozy! Kopinya enak banget, terutama manual brew-nya. Pas banget buat nugas atau sekadar me time.",
        rating: 5
    },
    {
        name: "Budi Santoso",
        role: "Freelancer",
        content: "Internet kencang, suasananya tenang. Baristanya ramah-ramah banget. Fix jadi basecamp baru!",
        rating: 5
    },
    {
        name: "Dina A.",
        role: "Foodie",
        content: "Cinnamon Roll-nya juara! Lembut dan manisnya pas. Cocok banget dipadukan sama Latte hangat.",
        rating: 4
    },
    {
        name: "Rizky M.",
        role: "Designer",
        content: "Design tempatnya estetik banget, setiap sudut instagramable. Kopinya juga serius, bukan cuma jual tempat.",
        rating: 5
    },
    {
        name: "Putri L.",
        role: "Student",
        content: "Harganya affordable buat kantong mahasiswa tapi rasanya premium. Suka banget sama Es Kopi Senja-nya.",
        rating: 5
    }
];

function TestimonialCard({ name, role, content, rating }: { name: string, role: string, content: string, rating: number }) {
    return (
        <div className="bg-background p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative">
            <div className="flex gap-1 mb-4 text-yellow-500">
                {[...Array(5)].map((_, i) => (
                    <span key={i} className={i < rating ? "fill-current" : "text-gray-300"}>★</span>
                ))}
            </div>
            <p className="text-foreground leading-relaxed italic mb-6">"{content}"</p>
            <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center text-primary font-bold text-xl">
                    {name.charAt(0)}
                </div>
                <div>
                    <h4 className="font-bold font-heading text-lg">{name}</h4>
                    <p className="text-xs text-muted-foreground">{role}</p>
                </div>
            </div>
        </div>
    )
}

export function Testimonials() {
    return (
        <Section background="muted" className="overflow-hidden">
            <div className="text-center mb-16 space-y-4">
                <h2 className="text-3xl md:text-5xl font-bold font-heading text-primary">Apa Kata Mereka?</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                    Cerita dari mereka yang telah merasakan kehangatan di Kopi Senja.
                </p>
            </div>

            <div className="relative w-full overflow-hidden">
                <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-muted to-transparent z-10" />
                <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-muted to-transparent z-10" />

                <motion.div
                    className="flex gap-8 w-max"
                    animate={{ x: "-50%" }}
                    transition={{
                        duration: 30,
                        repeat: Infinity,
                        ease: "linear",
                        repeatType: "loop"
                    }}
                >
                    {/* Original + Duplicate for infinite loop */}
                    {[...testimonials, ...testimonials].map((t, i) => (
                        <div key={i} className="w-[350px] flex-shrink-0">
                            <TestimonialCard {...t} />
                        </div>
                    ))}
                </motion.div>
            </div>
        </Section>
    );
}
