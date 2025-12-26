'use client';

import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import React, { useEffect, useState } from 'react';

const partners = [
  'CoinGecko',
  'Indodax',
  'Tokocrypto',
  'OpenSea',
  'Rarible',
  'QuickNode',
  'Xendit',
  'GoPay',
  'OVO',
  'DANA',
  'ShopeePay',
  'AWS',
  'Firebase',
  '1inch',
  'PancakeSwap'
];

const Scroller = ({
  direction,
  speed,
  items
}: {
  direction: 'left' | 'right';
  speed: 'fast' | 'slow';
  items: string[];
}) => {
  return (
    <div className="scroller" data-direction={direction} data-speed={speed}>
      <div className="scroller-inner">
        {items.map((item, idx) => (
          <div
            key={idx}
            className="flex-shrink-0 w-48 h-16 flex items-center justify-center rounded-lg border-2 border-white/10 bg-gray-800/10 backdrop-blur-sm mx-4"
          >
            <span className="text-lg font-bold text-gray-300">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const Partners = () => {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) {
        return null;
    }

  const scrollerItems = [...partners, ...partners]; // Duplicate for smooth looping
  
  const lane1 = scrollerItems.slice(0, 8);
  const lane2 = scrollerItems.slice(8, 15);
  const lane3 = [...scrollerItems.slice(15, 20), ...scrollerItems.slice(0,3)];


  return (
    <section id="partners" className="relative w-full bg-background py-20 md:py-28 lg:py-36 overflow-hidden">
      <div className="radial-glow-top"></div>
      <div className="container z-10 mx-auto px-4">
        <div className="mx-auto max-w-3xl space-y-4 text-center">
          <Badge variant="outline" className="text-lg py-1 px-4 rounded-full border-primary/50 text-primary font-semibold">
            Our Partners
          </Badge>
          <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
            Powering the Ecosystem Together
          </h2>
          <p className="text-xl text-muted-foreground">
            We collaborate with industry leaders in technology, finance, and blockchain to build a robust and seamless Web3 experience for Indonesia.
          </p>
        </div>
      </div>
      <div className="relative mt-20 flex flex-col gap-8">
        <Scroller direction="left" speed="slow" items={lane1} />
        <Scroller direction="right" speed="fast" items={lane2} />
        <Scroller direction="left" speed="slow" items={lane3} />
      </div>
    </section>
  );
};

export default Partners;
