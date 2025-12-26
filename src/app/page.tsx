import { ArrowRightLeft, ShieldCheck, Wallet } from 'lucide-react';

import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Home() {
  const services = [
    {
      icon: <Wallet className="h-8 w-8 text-primary" />,
      title: 'Secure Digital Wallet',
      description:
        'Store, send, and receive your digital assets with top-tier, multi-layered security.',
    },
    {
      icon: <ArrowRightLeft className="h-8 w-8 text-primary" />,
      title: 'Seamless NFT Trading',
      description:
        'Explore, buy, and sell NFTs on our intuitive and user-friendly marketplace interface.',
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-primary" />,
      title: 'Optimized for Indonesia',
      description:
        'Tailored experience for the Indonesian market with localized support and features.',
    },
  ];

  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section
          id="home"
          className="container mx-auto grid grid-cols-1 items-center gap-8 px-4 py-16 md:py-24"
        >
          <div className="space-y-6 text-center md:text-left">
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
              The Future of Digital Assets in Indonesia is{' '}
              <span className="text-primary">BISA</span>
            </h1>
            <p className="mx-auto max-w-[600px] text-lg text-muted-foreground md:mx-0 md:text-xl">
              BISA Wallet is your secure gateway to the world of NFTs and
              cryptocurrency, built for the vibrant Indonesian community.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center md:justify-start">
              <Button size="lg" asChild>
                <a href="#services">Our Services</a>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <a href="#about">Learn More</a>
              </Button>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section
          id="about"
          className="w-full bg-secondary py-16 md:py-24 lg:py-32"
        >
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl space-y-4 text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                What is BISA Wallet?
              </h2>
              <p className="text-lg text-muted-foreground">
                BISA Wallet is more than just a digital wallet; it's an
                ecosystem designed to empower Indonesian users to confidently
                navigate the exciting world of digital assets. We provide a
                secure, intuitive platform for managing cryptocurrencies and
                trading NFTs, backed by powerful tools and localized insights.
                Our mission is to make digital finance accessible and profitable
                for everyone in Indonesia.
              </p>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section
          id="services"
          className="w-full py-16 md:py-24 lg:py-32"
        >
          <div className="container mx-auto space-y-12 px-4">
            <div className="mx-auto max-w-3xl space-y-4 text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Everything You Need in One Wallet
              </h2>
              <p className="text-lg text-muted-foreground">
                From robust security to a seamless trading experience, BISA
                Wallet offers a comprehensive suite of features.
              </p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <Card
                  key={service.title}
                  className="overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1"
                >
                  <CardHeader className="flex-row items-start gap-4 space-y-0">
                    {service.icon}
                    <div className="space-y-1">
                      <CardTitle className="font-headline text-xl">
                        {service.title}
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
