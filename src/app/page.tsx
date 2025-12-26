import {
  Users,
  LineChart,
  BookUser,
  ShieldCheck,
  Wallet,
  ArrowRightLeft,
  ShoppingBag,
  HeartHandshake,
  User,
  Palette,
  BarChart,
  Layers,
  FileText,
  TrendingUp,
} from 'lucide-react';

import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from '@/components/ui/card';
import { Check } from 'lucide-react';

export default function Home() {
  const targetUsers = [
    {
      icon: <User className="h-8 w-8 text-primary" />,
      title: 'Youth (18-35 y/o)',
      description:
        'Social-media natives and enthusiasts of memecoins & NFTs looking for the next trend.',
    },
    {
      icon: <ShoppingBag className="h-8 w-8 text-primary" />,
      title: 'Micro-Entrepreneurs',
      description:
        'Sellers on platforms like Tokopedia or Shopee wanting to accept crypto payments for their goods.',
    },
    {
      icon: <HeartHandshake className="h-8 w-8 text-primary" />,
      title: 'Remittance Recipients',
      description:
        'Families receiving cryptocurrency from overseas workers (TKI/TKW).',
    },
    {
      icon: <Palette className="h-8 w-8 text-primary" />,
      title: 'Local Artists & Creators',
      description:
        'NFT creators promoting Indonesian culture through digital art like Batik or Wayang.',
    },
  ];

  const services = [
    {
      icon: <Wallet className="h-8 w-8 text-primary" />,
      title: 'Unified Portfolio in Rupiah',
      description:
        'Sync assets from Ethereum, BNB Chain, Polygon, and Indodax Chain. See your total portfolio value in Indonesian Rupiah (IDR).',
    },
    {
      icon: <ArrowRightLeft className="h-8 w-8 text-primary" />,
      title: 'BISA Sosial Feed',
      description:
        'Discover trending local tokens and NFTs. Follow friends and influencers to see their trades and insights in real-time.',
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-primary" />,
      title: 'Fortified Security',
      description:
        'Login with biometrics (fingerprint/Face ID). Your private keys are stored securely on your device and never leave it.',
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: 'Built for Indonesia',
      description:
        'A complete Bahasa Indonesia interface, KYC Lite with NIK & selfie, and direct integration with GoPay, OVO, and DANA.',
    },
    {
      icon: <LineChart className="h-8 w-8 text-primary" />,
      title: 'Localized Market Analytics',
      description:
        'Track the "Indo Buzz Index" for social trends and get sentiment analysis in Bahasa Indonesia to make informed decisions.',
    },
    {
      icon: <BookUser className="h-8 w-8 text-primary" />,
      title: 'Simplified Regulation & Tax',
      description:
        'Generate OJK-compliant tax reports with one click. Use the optional "Halal Mode" to filter for Sharia-compliant tokens.',
    },
  ];

  const analyticsFeatures = [
    {
      icon: <TrendingUp className="h-8 w-8 text-primary" />,
      title: 'Local Token Performance',
      description:
        'View price charts (1h-1yr) in Rupiah and track the "Indo Buzz Index" which measures social volume and on-chain activity for Indonesian tokens.',
    },
    {
      icon: <BarChart className="h-8 w-8 text-primary" />,
      title: 'Portfolio Analytics (IDR)',
      description:
        'See your total asset value and ROI calculated in Indonesian Rupiah. Export OJK-compliant CSV reports for easy tax filing.',
    },
    {
      icon: <Layers className="h-8 w-8 text-primary" />,
      title: 'NFT Analytics',
      description:
        'Analyze local NFT collections with floor prices in IDR and check rarity rankings for curated collections like Digital Batik.',
    },
  ];

  const pricingTiers = [
    {
      name: 'Gratis',
      price: 'Rp 0',
      period: '',
      description: 'For anyone starting their Web3 journey in Indonesia.',
      features: [
        'Basic portfolio dashboard',
        'Standard swap & NFT purchases',
        'Access to social feed & notifications',
        '5 price alerts',
      ],
      buttonText: 'Get Started',
      variant: 'secondary' as const,
    },
    {
      name: 'BISA Pro',
      price: 'Rp 99.000',
      period: '/bulan',
      description: 'For active traders and investors who need advanced tools.',
      features: [
        'Advanced analytics with detailed ROI',
        'Export OJK-compliant tax reports (CSV)',
        'Unlimited price alerts',
        'Real-time NFT floor price tracking',
        'Zero swap fees',
        '24/7 priority support (Bahasa Indonesia)',
      ],
      buttonText: 'Go Pro',
      variant: 'default' as const,
    },
    {
      name: 'Usaha',
      price: 'Rp 1.5Jt',
      period: '/bulan',
      description:
        'For micro-entrepreneurs (UMKM) integrating crypto into their business.',
      features: [
        'All BISA Pro features',
        'Crypto payment gateway for online stores',
        'Sales analytics dashboard',
        'Dedicated account manager',
      ],
      buttonText: 'Contact Sales',
      variant: 'secondary' as const,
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
              BISA Wallet is a mobile-first Web3 wallet built for Indonesia. We
              solve local barriers like language complexity, payment
              integration, and regulatory uncertainty to make crypto accessible
              to everyone.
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

        {/* Target Users Section */}
        <section
          id="users"
          className="w-full bg-secondary py-16 md:py-24 lg:py-32"
        >
          <div className="container mx-auto space-y-12 px-4">
            <div className="mx-auto max-w-3xl space-y-4 text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Built for Every Indonesian
              </h2>
              <p className="text-lg text-muted-foreground">
                From young crypto enthusiasts to local business owners, BISA
                Wallet empowers all Indonesians to participate in the digital
                economy.
              </p>
            </div>
            <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {targetUsers.map((user) => (
                <Card
                  key={user.title}
                  className="flex flex-col items-center text-center transition-all hover:shadow-lg hover:-translate-y-1 bg-card"
                >
                  <CardHeader className="items-center pb-4">
                    {user.icon}
                    <CardTitle className="font-headline text-xl pt-2">
                      {user.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="text-muted-foreground">{user.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section
          id="about"
          className="w-full bg-background py-16 md:py-24 lg:py-32"
        >
          <div className="container mx-auto px-4">
            <div className="mx-auto grid max-w-5xl items-center gap-12 lg:grid-cols-2">
              <div className="space-y-4">
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                  From Social Post to Asset in Seconds
                </h2>
                <p className="text-lg text-muted-foreground">
                  See what your friends are trading on the "BISA Sosial" feed
                  and act on it instantly. BISA Wallet integrates social
                  discovery with powerful, one-click trading. Here’s how easy
                  it is.
                </p>
              </div>
              <div className="flex flex-col gap-6 rounded-lg bg-card p-6 text-card-foreground shadow-md">
                <div className="space-y-1">
                  <h3 className="font-headline text-lg font-semibold">
                    1. Discover on "BISA Sosial"
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    See a friend's post: "@Siti just bought 5,000 $BATIK! +22%
                    in 1 hour!" and tap 'Buy'.
                  </p>
                </div>
                <div className="space-y-1">
                  <h3 className="font-headline text-lg font-semibold">
                    2. Analyze Local Insights
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    View the token page with price in Rupiah, liquidity data,
                    and holder statistics, like "92% of holders are from
                    Indonesia!".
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
        <section
          id="services"
          className="w-full bg-secondary py-16 md:py-24 lg:py-32"
        >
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
                  className="flex flex-col overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1 bg-card"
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

        {/* Analytics Section */}
        <section
          id="analytics"
          className="w-full bg-background py-16 md:py-24 lg:py-32"
        >
          <div className="container mx-auto space-y-12 px-4">
            <div className="mx-auto max-w-3xl space-y-4 text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Data-Driven Decisions, Localized for You
              </h2>
              <p className="text-lg text-muted-foreground">
                BISA provides Indonesia-focused analytics to help you make
                smarter investment decisions, all priced in Rupiah.
              </p>
            </div>
            <div className="mx-auto grid max-w-5xl gap-8 sm:grid-cols-1 lg:grid-cols-3">
              {analyticsFeatures.map((feature) => (
                <Card
                  key={feature.title}
                  className="flex flex-col text-center transition-all hover:shadow-lg hover:-translate-y-1"
                >
                  <CardHeader className="items-center pb-4">
                    {feature.icon}
                    <CardTitle className="font-headline text-xl pt-2">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section
          id="pricing"
          className="w-full bg-secondary py-16 md:py-24 lg:py-32"
        >
          <div className="container mx-auto space-y-12 px-4">
            <div className="mx-auto max-w-3xl space-y-4 text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Pricing that Makes Sense
              </h2>
              <p className="text-lg text-muted-foreground">
                Choose the plan that fits your needs. All prices in Indonesian
                Rupiah.
              </p>
            </div>
            <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-3">
              {pricingTiers.map((tier) => (
                <Card
                  key={tier.name}
                  className={`flex flex-col ${tier.name === 'BISA Pro' ? 'border-primary shadow-2xl' : ''} bg-card`}
                >
                  <CardHeader className="pb-4">
                    <CardTitle className="font-headline text-2xl">
                      {tier.name}
                    </CardTitle>
                    <CardDescription>{tier.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 space-y-6">
                    <div className="flex items-baseline">
                      <span className="text-4xl font-bold">{tier.price}</span>
                      {tier.period && (
                        <span className="ml-1 text-muted-foreground">
                          {tier.period}
                        </span>
                      )}
                    </div>
                    <ul className="space-y-3">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-3">
                          <Check className="h-5 w-5 text-primary" />
                          <span className="text-muted-foreground">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <Button
                      size="lg"
                      variant={tier.variant}
                      className="w-full"
                    >
                      {tier.buttonText}
                    </Button>
                  </CardFooter>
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