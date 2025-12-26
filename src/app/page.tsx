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
  Scale,
  Landmark,
  Shield,
  BookLock,
  Network,
  ListFilter,
  BadgeCheck,
  Smartphone,
  ThumbsDown,
  Clock,
  Link,
  MessageCircleWarning,
  Moon,
  Laptop,
  Target,
  Rocket,
  Check,
  X,
  BotMessageSquare,
  DollarSign,
  Briefcase,
  Users2,
  HandCoins,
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

export default function Home() {
  const problemPoints = [
    {
      icon: <MessageCircleWarning className="h-10 w-10 text-primary" />,
      title: 'Language & Complexity Barrier',
      description:
        'Most Web3 platforms use English and complex jargon, alienating 95% of Indonesians who are not fluent in English and new to crypto.',
    },
    {
      icon: <Landmark className="h-10 w-10 text-primary" />,
      title: 'Payment Gaps',
      description:
        'Users face high fees and slow processes using international bank transfers. There is no direct integration with local e-wallets like GoPay, OVO, or DANA.',
    },
    {
      icon: <BookLock className="h-10 w-10 text-primary" />,
      title: 'Regulatory Uncertainty',
      description:
        'Navigating Bappebti and OJK regulations for crypto and taxes is confusing and creates a high barrier to entry for compliant investing.',
    },
    {
      icon: <TrendingUp className="h-10 w-10 text-primary" />,
      title: 'Lack of Local Context',
      description:
        'Global platforms ignore local trends, Indonesian NFT creators, and community-driven memecoins, making the market feel irrelevant.',
    },
  ];

  const solutionPoints = [
    {
      icon: <Rocket className="h-8 w-8 text-primary" />,
      title: '100% Bahasa Indonesia First',
      description:
        'An intuitive, mobile-first interface entirely in Bahasa Indonesia, designed for simplicity and ease of use.',
    },
    {
      icon: <Wallet className="h-8 w-8 text-primary" />,
      title: 'Seamless E-Wallet Integration',
      description:
        'One-click crypto purchases using GoPay, OVO, DANA, and ShopeePay, making fiat on-ramps instant and affordable.',
    },
    {
      icon: <BookUser className="h-8 w-8 text-primary" />,
      title: 'Built-in Social Trading',
      description:
        'A "BISA Sosial" feed to discover trending local tokens and NFTs by following friends and Indonesian influencers.',
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-primary" />,
      title: 'Simplified Compliance',
      description:
        'Automated OJK-compliant tax reporting and an optional "Halal Mode" to filter for Sharia-compliant assets.',
    },
  ];

  const marketStats = [
    {
      value: '280M',
      label: 'Population',
      description: '4th largest in the world.',
    },
    {
      value: '220M',
      label: 'Internet Users',
      description: 'A massive, digitally-connected audience.',
    },
    {
      value: '19M',
      label: 'Crypto Owners',
      description: 'Growing rapidly, but still only 9% penetration.',
    },
    {
      value: '$25.9B',
      label: '2023 Transaction Volume',
      description: 'Despite a bear market, proving market resilience.',
    },
  ];

  const targetUsers = [
    {
      icon: <Users className="h-8 w-8 text-primary" />,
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
    {
      icon: <Smartphone className="h-8 w-8 text-primary" />,
      title: 'New Crypto Users',
      description:
        'First-time investors seeking simplicity, a user-friendly interface, and guidance in their native language.',
    },
  ];

  const revenueStreams = [
    {
      icon: <HandCoins className="h-8 w-8 text-primary" />,
      title: 'Fiat On-Ramp Markup',
      description:
        'A competitive 3.5-5% fee on IDR deposits via e-wallets (GoPay, OVO, DANA), significantly lower than global standards.',
    },
    {
      icon: <ArrowRightLeft className="h-8 w-8 text-primary" />,
      title: 'Swap Fee',
      description:
        'A nominal 0.5-1% fee on all token swaps, paid in the transacted cryptocurrency.',
    },
    {
      icon: <Layers className="h-8 w-8 text-primary" />,
      title: 'NFT Marketplace Fee',
      description:
        'A 1.5% commission on NFT sales, providing a liquid market for local creators and collectors.',
    },
    {
      icon: <Users2 className="h-8 w-8 text-primary" />,
      title: 'BISA Pro Subscription',
      description:
        'Monthly/annual subscription for premium features like advanced analytics, zero swap fees, and OJK tax reporting.',
    },
    {
      icon: <Briefcase className="h-8 w-8 text-primary" />,
      title: 'Sponsored Listings',
      description:
        'Promotional opportunities for local token projects and NFT collections on the "Trending" feed, clearly labeled as "Didukung BISA".',
    },
  ];

  const competitors = [
    {
      name: 'Tokocrypto',
      advantages: ['Regulated by Bappebti', 'Direct IDR Support'],
      disadvantages: ['No Social Features', 'Complex UI for beginners'],
      bisaAdvantage: 'BISA Sosial, ultra-simple UX, local NFTs.',
    },
    {
      name: 'Binance Indonesia',
      advantages: ['500+ assets', 'Staking', 'Advanced Charts'],
      disadvantages: [
        'English Language UI',
        'No local e-wallet integration',
      ],
      bisaAdvantage: '100% Bahasa Indonesia, 1-click buy with GoPay/DANA.',
    },
    {
      name: 'Indodax',
      advantages: ['First Indonesian exchange', 'P2P IDR market'],
      disadvantages: ['No integrated wallet', 'No NFT support'],
      bisaAdvantage: 'Wallet + exchange + NFTs in one single app!',
    },
  ];

  return (
    <>
      <Header />
      <main className="flex-1">
        {/* Hero / Cover Slide */}
        <section
          id="home"
          className="container mx-auto flex flex-col items-center justify-center space-y-8 px-4 py-24 text-center md:py-32"
        >
          <div className="relative">
             <BotMessageSquare className="h-20 w-20 text-primary" />
             <div className="absolute -inset-2 -z-10 rounded-full bg-primary/20 blur-2xl"></div>
          </div>

          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
            BISA Wallet
          </h1>
          <p className="font-headline mx-auto max-w-2xl text-2xl text-muted-foreground md:text-3xl">
            The Web3 Wallet Re-Engineered for Indonesia.
            <br />
            <span className="text-primary">
              "Aksesibel, Memberdayakan, Semua Bisa Web3"
            </span>
          </p>
          <p className="max-w-3xl text-lg text-foreground/80">
            BISA Wallet is a mobile-first Web3 wallet & trading platform built
            exclusively for Indonesian users. It merges portfolio management,
            token/NFT trading, and social engagement into one intuitive,
            Bahasa-Indonesia-first app.
          </p>
        </section>

        {/* The Problem */}
        <section
          id="problem"
          className="w-full bg-gradient-to-b from-secondary/50 to-background py-16 md:py-24 lg:py-32"
        >
          <div className="container mx-auto space-y-12 px-4">
            <div className="mx-auto max-w-3xl space-y-4 text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                The Problem: Web3 is Leaving Indonesia Behind
              </h2>
              <p className="text-lg text-muted-foreground">
                Despite a massive, digitally-native population, crypto adoption
                in Indonesia is stalled by fundamental, localized barriers that
                global platforms ignore.
              </p>
            </div>
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {problemPoints.map((point) => (
                <Card
                  key={point.title}
                  className="flex flex-col items-center text-center bg-card/80 backdrop-blur-sm border-border/50 shadow-lg transition-all duration-300 hover:shadow-primary/20 hover:-translate-y-2"
                >
                  <CardHeader className="items-center pb-4">
                    <div className="p-3 bg-primary/10 rounded-full">
                        {point.icon}
                    </div>
                    <CardTitle className="font-headline text-xl pt-4">
                      {point.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      {point.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* The Solution */}
        <section
          id="solution"
          className="w-full bg-background py-16 md:py-24 lg:py-32"
        >
          <div className="container mx-auto space-y-16 px-4">
            <div className="mx-auto max-w-3xl space-y-4 text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Our Solution: The Hyper-Local Super App for Web3
              </h2>
              <p className="text-lg text-muted-foreground">
                BISA Wallet is not just another wallet. It's a comprehensive
                ecosystem designed to solve Indonesia's unique challenges,
                making Web3 accessible, relevant, and simple for everyone.
              </p>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-12 sm:grid-cols-2 md:grid-cols-4">
              {solutionPoints.map((point) => (
                <div key={point.title} className="group flex flex-col items-center gap-4 text-center">
                  <div className="p-3 bg-primary/10 rounded-full ring-4 ring-primary/5 group-hover:ring-primary/20 transition-all duration-300">
                    {point.icon}
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-headline text-xl font-bold">{point.title}</h3>
                    <p className="text-muted-foreground">{point.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Market Opportunity */}
        <section
          id="market"
          className="w-full bg-gradient-to-b from-secondary/50 to-background py-16 md:py-24 lg:py-32"
        >
          <div className="container mx-auto space-y-12 px-4">
            <div className="mx-auto max-w-3xl space-y-4 text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                The Market: A Sleeping Giant Awakens
              </h2>
              <p className="text-lg text-muted-foreground">
                Indonesia is one of the world's most promising, yet
                underserved, crypto markets. The potential for growth is
                immense.
              </p>
            </div>
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {marketStats.map((stat) => (
                <Card
                  key={stat.label}
                  className="flex flex-col items-center justify-center p-6 text-center bg-card/80 backdrop-blur-sm border-border/50 shadow-lg transition-all duration-300 hover:shadow-primary/20 hover:-translate-y-2 hover:border-primary/30"
                >
                  <div className="text-5xl font-bold text-primary">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-xl font-semibold">
                    {stat.label}
                  </div>
                  <p className="mt-1 text-muted-foreground">
                    {stat.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Target Users Section */}
        <section
          id="users"
          className="w-full bg-background py-16 md:py-24 lg:py-32"
        >
          <div className="container mx-auto space-y-12 px-4">
            <div className="mx-auto max-w-3xl space-y-4 text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Target Audience: Built for Every Indonesian
              </h2>
              <p className="text-lg text-muted-foreground">
                We focus on key underserved segments with the highest potential for adoption, from young enthusiasts to local business owners.
              </p>
            </div>
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
              {targetUsers.map((user) => (
                <Card
                  key={user.title}
                  className="flex flex-col items-center text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-2 bg-card/80 backdrop-blur-sm border-border/50 shadow-lg"
                >
                  <CardHeader className="items-center pb-4">
                    <div className="p-3 bg-primary/10 rounded-full">
                        {user.icon}
                    </div>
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

        {/* Business Model */}
        <section
          id="business-model"
          className="w-full bg-gradient-to-b from-secondary/50 to-background py-16 md:py-24 lg:py-32"
        >
          <div className="container mx-auto space-y-12 px-4">
            <div className="mx-auto max-w-3xl space-y-4 text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Business Model: Diversified & Localized Revenue
              </h2>
              <p className="text-lg text-muted-foreground">
                Our monetization strategy is tailored to the Indonesian market, balancing user-friendly pricing with sustainable growth. 80% of revenue is projected from transaction fees.
              </p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {revenueStreams.slice(0,3).map((stream) => (
                <Card
                  key={stream.title}
                  className="flex flex-col overflow-hidden bg-card/80 backdrop-blur-sm border-border/50 shadow-lg transition-all duration-300 hover:shadow-primary/20 hover:-translate-y-2"
                >
                  <CardHeader className="flex-row items-center gap-4 space-y-0 pb-4">
                    <div className="p-2 bg-primary/10 rounded-full">{stream.icon}</div>
                    <CardTitle className="font-headline text-xl">
                      {stream.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="text-muted-foreground">
                      {stream.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
               {revenueStreams.slice(3).map((stream) => (
                <Card
                  key={stream.title}
                  className="flex flex-col overflow-hidden bg-card/80 backdrop-blur-sm border-border/50 shadow-lg transition-all duration-300 hover:shadow-primary/20 hover:-translate-y-2 sm:col-span-1 lg:col-span-1"
                >
                   <CardHeader className="flex-row items-center gap-4 space-y-0 pb-4">
                    <div className="p-2 bg-primary/10 rounded-full">{stream.icon}</div>
                    <CardTitle className="font-headline text-xl">
                      {stream.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="text-muted-foreground">
                      {stream.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Competitors Section */}
        <section
          id="competitors"
          className="w-full bg-background py-16 md:py-24 lg:py-32"
        >
          <div className="container mx-auto space-y-12 px-4">
            <div className="mx-auto max-w-3xl space-y-4 text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                The Competitive Edge
              </h2>
              <p className="text-lg text-muted-foreground">
                Existing players are either too complex, too global, or too limited. BISA Wallet is the only all-in-one, hyper-local solution.
              </p>
            </div>
            <div className="grid gap-8 lg:grid-cols-3">
              {competitors.map((competitor) => (
                <Card key={competitor.name} className="flex flex-col bg-card/80 backdrop-blur-sm border-border/50 shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
                  <CardHeader>
                    <CardTitle className="font-headline text-2xl">
                      {competitor.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col justify-between space-y-6">
                    <div>
                      <h4 className="mb-2 font-semibold">Strengths</h4>
                      <ul className="space-y-2">
                        {competitor.advantages.map((adv) => (
                          <li key={adv} className="flex items-start gap-2">
                            <Check className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                            <span className="text-muted-foreground">{adv}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="mb-2 font-semibold">Weaknesses</h4>
                      <ul className="space-y-2">
                        {competitor.disadvantages.map((dis) => (
                          <li key={dis} className="flex items-start gap-2">
                            <X className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                            <span className="text-muted-foreground">{dis}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                   <CardFooter className="bg-primary/5 mt-auto p-4">
                      <div className="flex items-start gap-3">
                        <Wallet className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                        <div>
                           <h4 className="mb-1 font-semibold text-primary/90">BISA's Advantage</h4>
                           <p className="font-semibold text-primary">
                             {competitor.bisaAdvantage}
                           </p>
                        </div>
                      </div>
                    </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact / The Ask */}
        <section
          id="contact"
          className="w-full bg-gradient-to-b from-secondary/50 to-background py-16 md:py-24 lg:py-32"
        >
          <div className="container mx-auto flex flex-col items-center justify-center gap-6 px-4 text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Join Us in Empowering Indonesia's Digital Future
            </h2>
            <p className="max-w-2xl text-lg text-muted-foreground">
              We are seeking seed funding to scale our team, accelerate user acquisition, and solidify our position as the leading Web3 platform in Indonesia. Let's build the future together.
            </p>
            <Button size="lg" asChild className="shadow-lg hover:shadow-primary/40 transition-shadow">
              <a href="mailto:invest@bisawallet.com">Contact Us to Invest</a>
            </Button>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
