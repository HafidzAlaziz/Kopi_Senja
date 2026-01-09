"use client";

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { useCart } from '@/context/CartContext';
import { CreditCard, Wallet, Banknote, CheckCircle, Smartphone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PAYMENT_METHODS = [
    { id: 'qris', name: 'QRIS', icon: Smartphone, description: 'Scan QR Code' },
    { id: 'ewallet', name: 'E-Wallet', icon: Wallet, description: 'Gopay / OVO / Dana' },
    { id: 'cash', name: 'Tunai', icon: Banknote, description: 'Bayar di Kasir' },
];

export default function CheckoutPage() {
    const { items, totalPrice, clearCart } = useCart();
    const router = useRouter();
    const [step, setStep] = React.useState<'details' | 'payment' | 'success'>('details');
    const [formData, setFormData] = React.useState({
        name: '',
        table: '',
        notes: ''
    });
    const [selectedPayment, setSelectedPayment] = React.useState('');
    const [isProcessing, setIsProcessing] = React.useState(false);

    // Redirect if cart is empty
    React.useEffect(() => {
        if (items.length === 0 && step !== 'success') {
            router.push('/menu');
        }
    }, [items, router, step]);

    const handleDetailsSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStep('payment');
    };

    const handlePayment = async () => {
        if (!selectedPayment) return;
        setIsProcessing(true);

        // Simulate payment processing
        await new Promise(resolve => setTimeout(resolve, 2000));

        setIsProcessing(false);
        setStep('success');

        // Generate WhatsApp Order
        const orderId = `ORD-${Math.floor(Math.random() * 10000)}`;
        const itemsList = items.map(item => `- ${item.name} (${item.quantity}x)`).join('%0A');
        const total = new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(totalPrice);

        const message = `*Pesanan Baru #${orderId}*%0A%0A` +
            `*Nama:* ${formData.name}%0A` +
            `*Meja/Lokasi:* ${formData.table}%0A` +
            `*Catatan:* ${formData.notes || '-'}%0A%0A` +
            `*Pesanan:*%0A${itemsList}%0A%0A` +
            `*Total:* ${total}%0A` +
            `*Metode Pembayaran:* ${PAYMENT_METHODS.find(p => p.id === selectedPayment)?.name}`;

        const phoneNumber = "6281234567890"; // Replace with actual number

        // Open WhatsApp in new tab after a brief delay to show success state
        setTimeout(() => {
            window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
            clearCart();
        }, 1500);
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(price);
    };

    return (
        <main className="min-h-screen flex flex-col pt-20 bg-muted/30">
            <Navbar />

            <Section className="flex-1 max-w-4xl mx-auto w-full">
                <div className="bg-white rounded-2xl shadow-xl border border-primary/10 overflow-hidden">
                    {/* Header */}
                    <div className="bg-primary/5 p-6 border-b border-primary/10">
                        <h1 className="text-2xl font-bold font-heading text-center">Checkout</h1>

                        {/* Steps Indicator */}
                        <div className="flex justify-center mt-6 gap-4">
                            {['Detail Pesanan', 'Pembayaran', 'Selesai'].map((label, idx) => {
                                const currentStepIdx = ['details', 'payment', 'success'].indexOf(step);
                                const isActive = idx <= currentStepIdx;
                                return (
                                    <div key={label} className="flex items-center gap-2">
                                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${isActive ? 'bg-primary text-white' : 'bg-secondary/20 text-muted-foreground'
                                            }`}>
                                            {idx + 1}
                                        </div>
                                        <span className={`text-sm font-medium ${isActive ? 'text-foreground' : 'text-muted-foreground'}`}>
                                            {label}
                                        </span>
                                        {idx < 2 && <div className="w-8 h-[2px] bg-secondary/20" />}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="p-6 md:p-8">
                        <AnimatePresence mode="wait">
                            {step === 'details' && (
                                <motion.div
                                    key="details"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="space-y-6"
                                >
                                    <div className="grid md:grid-cols-2 gap-8">
                                        <div className="space-y-6">
                                            <h2 className="text-xl font-bold border-b border-border pb-2">Informasi Pemesan</h2>
                                            <form id="checkout-form" onSubmit={handleDetailsSubmit} className="space-y-4">
                                                <div className="space-y-2">
                                                    <label className="text-sm font-semibold">Nama Lengkap</label>
                                                    <input
                                                        required
                                                        type="text"
                                                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
                                                        value={formData.name}
                                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                                        placeholder="Masukkan nama Anda"
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-sm font-semibold">Nomor Meja / Alamat</label>
                                                    <input
                                                        required
                                                        type="text"
                                                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary/20 outline-none"
                                                        value={formData.table}
                                                        onChange={e => setFormData({ ...formData, table: e.target.value })}
                                                        placeholder="Contoh: Meja 5 atau Alamat Pengiriman"
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <label className="text-sm font-semibold">Catatan Tambahan (Opsional)</label>
                                                    <textarea
                                                        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary/20 outline-none h-24 resize-none"
                                                        value={formData.notes}
                                                        onChange={e => setFormData({ ...formData, notes: e.target.value })}
                                                        placeholder="Contoh: Kurangi gula, tanpa es, dll."
                                                    />
                                                </div>
                                            </form>
                                        </div>

                                        <div className="bg-secondary/5 p-6 rounded-xl border border-secondary/20 h-fit">
                                            <h2 className="text-xl font-bold mb-4">Ringkasan Pesanan</h2>
                                            <div className="space-y-3 mb-6 max-h-[300px] overflow-y-auto pr-2">
                                                {items.map(item => (
                                                    <div key={item.id} className="flex justify-between items-center text-sm">
                                                        <span>{item.name} <span className="text-muted-foreground">x{item.quantity}</span></span>
                                                        <span className="font-semibold">{item.price}</span>
                                                    </div>
                                                ))}
                                            </div>
                                            <div className="border-t border-border pt-4 flex justify-between items-center text-lg font-bold">
                                                <span>Total</span>
                                                <span className="text-primary">{formatPrice(totalPrice)}</span>
                                            </div>
                                            <Button form="checkout-form" type="submit" className="w-full mt-6">
                                                Lanjut Pembayaran
                                            </Button>
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {step === 'payment' && (
                                <motion.div
                                    key="payment"
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    className="max-w-xl mx-auto space-y-8"
                                >
                                    <div className="text-center space-y-2">
                                        <h2 className="text-2xl font-bold">Metode Pembayaran</h2>
                                        <p className="text-muted-foreground">Pilih metode pembayaran yang Anda inginkan</p>
                                    </div>

                                    <div className="grid gap-4">
                                        {PAYMENT_METHODS.map((method) => {
                                            const Icon = method.icon;
                                            return (
                                                <button
                                                    key={method.id}
                                                    onClick={() => setSelectedPayment(method.id)}
                                                    className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${selectedPayment === method.id
                                                        ? 'border-primary bg-primary/5 shadow-md'
                                                        : 'border-transparent bg-secondary/10 hover:bg-secondary/20'
                                                        }`}
                                                >
                                                    <div className={`p-3 rounded-full ${selectedPayment === method.id ? 'bg-primary text-white' : 'bg-white text-muted-foreground'}`}>
                                                        <Icon size={24} />
                                                    </div>
                                                    <div className="text-left">
                                                        <h3 className="font-bold">{method.name}</h3>
                                                        <p className="text-sm text-muted-foreground">{method.description}</p>
                                                    </div>
                                                    {selectedPayment === method.id && (
                                                        <CheckCircle className="ml-auto text-primary" />
                                                    )}
                                                </button>
                                            );
                                        })}
                                    </div>

                                    <div className="flex gap-4">
                                        <Button
                                            variant="outline"
                                            onClick={() => setStep('details')}
                                            className="flex-1"
                                            disabled={isProcessing}
                                        >
                                            Kembali
                                        </Button>
                                        <Button
                                            onClick={handlePayment}
                                            disabled={!selectedPayment || isProcessing}
                                            className="flex-1"
                                        >
                                            {isProcessing ? 'Memproses...' : `Bayar ${formatPrice(totalPrice)}`}
                                        </Button>
                                    </div>
                                </motion.div>
                            )}

                            {step === 'success' && (
                                <motion.div
                                    key="success"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-center py-12 space-y-6"
                                >
                                    <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto text-green-600 mb-6">
                                        <CheckCircle size={48} />
                                    </div>
                                    <div className="space-y-2">
                                        <h2 className="text-3xl font-bold font-heading">Pesanan Berhasil!</h2>
                                        <p className="text-muted-foreground max-w-md mx-auto">
                                            Terima kasih telah memesan. Anda akan diarahkan ke WhatsApp untuk konfirmasi pesanan ini.
                                        </p>
                                    </div>

                                    <div className="bg-secondary/10 p-6 rounded-xl max-w-sm mx-auto mt-8">
                                        <p className="font-medium text-sm text-muted-foreground mb-2">Mohon selesaikan pembayaran melalui WhatsApp admin kami.</p>
                                        <Button
                                            variant="outline"
                                            onClick={() => router.push('/')}
                                            className="mt-4"
                                        >
                                            Kembali ke Beranda
                                        </Button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </Section>

            <Footer />
        </main>
    );
}
