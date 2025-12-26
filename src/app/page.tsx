import {
  Users,
  LineChart,
  BookUser,
  ShieldCheck,
  Wallet,
  ArrowRightLeft,
} from 'lucide-react';

import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Home() {
  const services = [
    {
      icon: <Wallet className="h-8 w-8 text-primary" />,
      title: 'Unified Portfolio Dashboard',
      description:
        'Automatically sync assets from multiple wallets and view your entire portfolio valued in Indonesian Rupiah (IDR).',
    },
    {
      icon: <ArrowRightLeft className="h-8 w-8 text-primary" />,
      title: 'Seamless Social Trading',
      description:
        'Follow friends and influencers, see their trades in real-time, and buy trending local tokens or NFTs with a single click.',
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-primary" />,
      title: 'Fortified Security',
      description:
        'Your security is our priority. Benefit from biometric login and on-device private key storage, ensuring your assets are always safe.',
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: 'Built for Indonesian Users',
      description:
        'From a Bahasa Indonesia-first interface to KYC Lite with NIK & selfie, we are tailored for the Indonesian market.',
    },
    {
      icon: <LineChart className="h-8 w-8 text-primary" />,
      title: 'Localized Market Analytics',
      description:
        'Access real-time token prices in IDR, track our "Indo Buzz Index" for social trends, and get sentiment analysis in Bahasa Indonesia.',
    },
    {
      icon: <BookUser className="h-8 w-8 text-primary" />,
      title: 'Simplified Regulation',
      description:
        'Generate OJK-compliant tax reports with one click and use our optional "Halal Mode" to filter tokens for Sharia compliance.',
    },
  ];

  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section
          id="home"
          className="container mx-auto flex flex-col items-center justify-center px-4 py-24 text-center md:py-32"
        >
          <div className="space-y-6">
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
              Semua Bisa <span className="text-primary">Web3</span>
            </h1>
            <p className="mx-auto max-w-[700px] text-lg text-muted-foreground md:text-xl">
              BISA Wallet is the all-in-one Web3 platform for Indonesia.
              Discover, trade, and own digital assets with a simple, secure, and
              social-first experience, all in Bahasa Indonesia.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button size="lg" asChild>
                <a href="#services">Explore Features</a>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <a href="#about">How It Works</a>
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
            <div className="mx-auto grid max-w-5xl items-center gap-12 lg:grid-cols-2">
              <div className="space-y-4">
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  From Social Post to Asset in Seconds
                </h2>
                <p className="text-lg text-muted-foreground">
                  See what your friends are trading and act on it instantly.
                  BISA Wallet integrates social discovery with powerful,
                  one-click trading.
                </p>
              </div>
              <div className="flex flex-col gap-6 rounded-lg bg-card p-6 text-card-foreground shadow-md">
                <div className="space-y-1">
                  <h3 className="font-headline text-lg font-semibold">
                    1. Discover on "BISA Sosial"
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    See a post from your friend: "@Siti just bought 5,000
                    $BATIK! +22% in 1 hour!" and tap 'Buy'.
                  </p>
                </div>
                <div className="space-y-1">
                  <h3 className="font-headline text-lg font-semibold">
                    2. Analyze Local Insights
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    View the token page with price in Rupiah, liquidity data from
                    local exchanges, and holder statistics.
                  </p>
                </div>
                <div className="space-y-1">
                  <h3 className="font-headline text-lg font-semibold">
                    3. Buy with E-Wallets
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Enter the amount in IDR (e.g., Rp 50,000). Confirm your
                    purchase with one click using GoPay, OVO, or DANA.
                  </p>
                </div>
                <div className="space-y-1">
                  <h3 className="font-headline text-lg font-semibold">
                    4. Own Your Asset
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Your new tokens appear instantly in your portfolio. Your
                    trade is shared to your feed (optional).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="w-full py-16 md:py-24 lg:py-32">
          <div className="container mx-auto space-y-12 px-4">
            <div className="mx-auto max-w-3xl space-y-4 text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                A Wallet Re-Engineered for Indonesia
              </h2>
              <p className="text-lg text-muted-foreground">
                We solve local challenges with features designed exclusively for
                the Indonesian market, making Web3 accessible to everyone.
              </p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <Card
                  key={service.title}
                  className="flex flex-col overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1"
                >
                  <CardHeader className="flex-row items-start gap-4 space-y-0 pb-4">
                    {service.icon}
                    <div className="space-y-1">
                      <CardTitle className="font-headline text-xl">
                        {service.title}
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1">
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
