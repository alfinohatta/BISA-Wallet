'use client';

import React from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Users, ShoppingBag, HeartHandshake, Palette, Smartphone } from 'lucide-react';

const testimonials = [
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    name: 'Budi (22)',
    title: 'Mahasiswa & Crypto Enthusiast',
    quote:
      'Awalnya pusing lihat platform luar, tapi BISA Wallet ini gampang banget! Bisa langsung top up dari GoPay dan ikutin teman-teman beli token lokal. Seru banget!',
  },
  {
    icon: <ShoppingBag className="h-8 w-8 text-primary" />,
    name: 'Ibu Rini (41)',
    title: 'Pemilik UMKM Online',
    quote:
      'Sekarang toko online saya bisa terima pembayaran crypto. Dulu ribet, sekarang pelanggan tinggal scan dan bayar. Penjualan jadi lebih modern dan menjangkau pasar baru.',
  },
  {
    icon: <HeartHandshake className="h-8 w-8 text-primary" />,
    name: 'Pak Agus (55)',
    title: 'Penerima Remitansi',
    quote:
      'Anak saya di luar negeri sekarang kirim uang pakai crypto. Dengan BISA, saya bisa langsung cairkan ke Rupiah tanpa potongan besar. Sangat membantu keluarga kami.',
  },
  {
    icon: <Palette className="h-8 w-8 text-primary" />,
    name: 'Sari (28)',
    title: 'Seniman Digital (NFT Creator)',
    quote:
      'Akhirnya ada platform yang fokus ke kreator Indonesia! Jual NFT Batik saya jadi lebih gampang. Komunitasnya juga supportif banget, rasanya seperti di rumah.',
  },
  {
    icon: <Smartphone className="h-8 w-8 text-primary" />,
    name: 'Dewi (34)',
    title: 'Investor Kripto Pemula',
    quote:
      'Saya selalu takut salah klik kalau pakai aplikasi trading. Tapi BISA Wallet ini beda, semuanya pakai Bahasa Indonesia dan alurnya jelas. Sekarang saya lebih percaya diri investasi.',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative w-full bg-background py-20 md:py-28 lg:py-36 overflow-hidden">
        <div className="radial-glow-top"></div>
        <div className="container z-10 mx-auto px-4">
            <div className="mx-auto max-w-3xl space-y-4 text-center">
                <Badge variant="outline" className="text-lg py-1 px-4 rounded-full border-primary/50 text-primary font-semibold">
                    Testimonials
                </Badge>
                <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                    What Our Users Say
                </h2>
                <p className="text-xl text-muted-foreground">
                    Real stories from real people in the BISA ecosystem.
                </p>
            </div>

            <div className="mt-20">
                <Carousel
                    opts={{
                        align: 'start',
                        loop: true,
                    }}
                    className="w-full max-w-5xl mx-auto"
                >
                    <CarouselContent>
                        {testimonials.map((testimonial, index) => (
                            <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                                <div className="p-4">
                                    <Card className="card-3d flex h-full flex-col">
                                        <CardContent className="flex-1 p-8 flex flex-col items-center text-center">
                                            <div className="icon-glow mb-6 p-4 bg-primary/10 rounded-full">
                                                {testimonial.icon}
                                            </div>
                                            <p className="text-lg font-medium text-foreground/90 flex-grow">
                                                "{testimonial.quote}"
                                            </p>
                                            <div className="mt-6">
                                                <p className="font-bold text-lg">{testimonial.name}</p>
                                                <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious className="text-foreground border-border bg-background/50 backdrop-blur-sm hover:bg-primary/10 hover:text-primary transition-all duration-300" />
                    <CarouselNext className="text-foreground border-border bg-background/50 backdrop-blur-sm hover:bg-primary/10 hover:text-primary transition-all duration-300" />
                </Carousel>
            </div>
        </div>
        <div className="radial-glow-bottom"></div>
    </section>
  );
}
