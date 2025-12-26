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
  FileCode2,
  BookOpenCheck,
  GanttChartSquare,
  Globe,
  FileWarning,
} from 'lucide-react';

import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import Partners from '@/components/partners';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import Testimonials from '@/components/testimonials';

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
      description: 'A competitive 3.5-5% fee on IDR deposits via e-wallets, significantly lower than global standards.',
      details: ['GoPay', 'OVO', 'DANA'],
    },
    {
      icon: <ArrowRightLeft className="h-8 w-8 text-primary" />,
      title: 'Swap Fee',
      description: 'A nominal 0.5-1% fee on all token swaps, paid in the transacted cryptocurrency.',
      details: ['Lowest-fee DEX routing', 'BNB Chain priority'],
    },
    {
      icon: <Layers className="h-8 w-8 text-primary" />,
      title: 'NFT Marketplace Fee',
      description: 'A 1.5% commission on NFT sales, providing a liquid market for local creators and collectors.',
      details: ['Indonesian collections', '1-click purchase'],
    },
    {
      icon: <Users2 className="h-8 w-8 text-primary" />,
      title: 'BISA Pro Subscription',
      description: 'Monthly/annual subscription for premium features like advanced analytics and zero swap fees.',
       details: ['OJK tax reports', 'Unlimited alerts'],
    },
    {
      icon: <Briefcase className="h-8 w-8 text-primary" />,
      title: 'Sponsored Listings',
      description: 'Promotional opportunities for local token projects and NFT collections on the "Trending" feed.',
      details: ['Labelled "Didukung BISA"'],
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
  
  const weaknesses = [
    {
      icon: <Network className="h-8 w-8 text-amber-500" />,
      title: 'Internet Connectivity',
      description: '30% of users in Indonesia face unstable internet. We need robust offline capabilities.',
      solution: 'Offline mode for portfolio viewing and transaction queuing, syncing automatically when online.',
    },
    {
      icon: <Clock className="h-8 w-8 text-amber-500" />,
      title: 'Slow KYC Process',
      description: 'NIK verification can take up to 48 hours, creating a frustrating onboarding experience.',
      solution: 'Implementing e-KTP integration for instant verification, reducing friction for new users.',
    },
    {
      icon: <Link className="h-8 w-8 text-amber-500" />,
      title: 'Limited Chain Support',
      description: 'Currently supporting only major chains, users are requesting local alternatives like Indodax Chain.',
      solution: 'Actively developing Indodax Chain integration to cater to local user preferences.',
    },
    {
      icon: <ListFilter className="h-8 w-8 text-amber-500" />,
      title: 'Social Feed Spam',
      description: 'The social feed is susceptible to spam from memecoin promotions, reducing its value.',
      solution: 'Introducing a "Friends Only" filter and deploying AI-powered spam detection models.',
    },
    {
      icon: <BookLock className="h-8 w-8 text-amber-500" />,
      title: 'Demand for Halal Mode',
      description: 'A significant portion of Muslim users are requesting a feature to filter for Sharia-compliant tokens.',
      solution: 'Developing a "Halal Mode" with a certified board to verify and label compliant assets.',
    },
     {
      icon: <Laptop className="h-8 w-8 text-amber-500" />,
      title: 'No Desktop Version',
      description: 'Professional and power users require a desktop version for advanced trading and analysis.',
      solution: 'A web-based app is on the roadmap for Q4 2025 to serve our more advanced user segment.',
    },
  ];

  const legalAndRegulatory = [
    {
      icon: <FileCode2 className="h-8 w-8 text-primary" />,
      title: 'PDP 27/2022 Compliance',
      description: "Indonesia's Personal Data Protection law requires explicit user consent for data collection (NIK, social posts).",
      solution: 'Implemented explicit opt-ins and a "Delete My Data" feature. On-chain data is immutable and disclosed as such.',
    },
    {
      icon: <GanttChartSquare className="h-8 w-8 text-primary" />,
      title: 'Kominfo Registration',
      description: 'All digital applications must be registered with the Ministry of Communication and Information Technology (Kominfo).',
      solution: 'BISA Wallet is fully registered and compliant with Kominfo regulations.',
    },
    {
      icon: <BadgeCheck className="h-8 w-8 text-primary" />,
      title: 'Bappebti License',
      description: 'Operating as a crypto asset service provider requires a license from Bappebti. We only list Bappebti-approved tokens.',
      solution: 'Our application for a Crypto Asset Service Provider (CASP) license is in process.',
    },
    {
      icon: <FileText className="h-8 w-8 text-primary" />,
      title: 'OJK Tax Reporting',
      description: 'Users need to report their crypto gains to the Financial Services Authority (OJK).',
      solution: 'BISA Pro automatically generates OJK-compliant tax reports (Form 1770) for simplified filing.',
    },
    {
      icon: <BookOpenCheck className="h-8 w-8 text-primary" />,
      title: 'Sharia Compliance',
      description: 'To serve the Muslim market, a "Halal Mode" is necessary to filter out non-compliant assets.',
      solution: 'An optional Halal Mode is in development, with assets verified by our internal Sharia advisory board.',
    },
    {
      icon: <Globe className="h-8 w-8 text-primary" />,
      title: 'Data Residency',
      description: 'Indonesian law mandates that all user data must be stored locally.',
      solution: 'All user data is stored on AWS Jakarta Region servers to ensure full compliance.',
    },
  ];

 const analyticsFeatures = [
    {
      icon: <TrendingUp className="h-8 w-8 text-primary" />,
      title: 'Local Token Performance',
      description: 'Track price charts (1h to 1yr) in Rupiah. The "Indo Buzz Index" measures social volume and on-chain activity to gauge local token popularity.',
    },
    {
      icon: <BarChart className="h-8 w-8 text-primary" />,
      title: 'Social Sentiment Analysis',
      description: 'Proprietary AI analyzes Bahasa Indonesia sentiment from social media posts, providing a simple "Positive," "Neutral," or "Negative" rating for local tokens.',
    },
    {
      icon: <LineChart className="h-8 w-8 text-primary" />,
      title: 'Rupiah-Based Portfolio Analytics',
      description: 'View your total assets and ROI in IDR for a clear, localized financial overview. Export OJK-compliant CSVs for easy tax reporting.',
    },
    {
      icon: <Layers className="h-8 w-8 text-primary" />,
      title: 'NFT Analytics for Indonesian Collections',
      description: 'Get the floor price in IDR and access rarity rankings for curated local NFT collections like Digital Batik, helping you make informed collecting decisions.',
    },
  ];

  const pricingTiers = [
    {
      title: 'Gratis',
      price: 'Rp 0',
      description: 'For the everyday user starting their Web3 journey.',
      features: [
        'Basic portfolio dashboard',
        'Standard swap & NFT trading',
        'Social feed & notifications',
        '5 custom price alerts',
      ],
      isFeatured: false,
    },
    {
      title: 'BISA Pro',
      price: 'Rp 99.000',
      period: '/bulan',
      description: 'For the serious investor and power user.',
      features: [
        'Advanced ROI & tax reports (OJK)',
        'Unlimited price alerts',
        'Real-time NFT floor price tracking (IDR)',
        'Zero swap fees',
        '24/7 priority support (Bahasa Indonesia)',
        'Early access to new features',
      ],
      isFeatured: true,
    },
    {
      title: 'Usaha',
      price: 'Rp 1.5Jt',
      period: '/bulan',
      description: 'For businesses (UMKM) integrating crypto payments.',
      features: [
        'All Pro features',
        'Crypto payment gateway for online stores',
        'Sales analytics dashboard',
        'Dedicated account manager',
      ],
      isFeatured: false,
    },
  ];


  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-background">
      <div className="grainy"></div>
      <Header />
      <main className="flex-1">
        {/* Hero / Cover Slide */}
        <section
          id="home"
          className="relative flex min-h-[calc(100vh-5rem)] w-full items-center justify-center overflow-hidden"
        >
          <div className="radial-glow-top"></div>
          <div className="container z-10 mx-auto flex flex-col items-center justify-center space-y-8 px-4 text-center">
            <div className="icon-glow">
              <Wallet className="h-24 w-24 text-primary" />
            </div>

            <h1 className="font-headline text-5xl font-bold tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl">
              BISA Wallet
            </h1>
            <p className="font-headline mx-auto max-w-4xl text-3xl text-muted-foreground md:text-4xl">
              The Web3 Wallet Re-Engineered for Indonesia.
              <br />
              <span className="text-glow text-primary">
                "Aksesibel, Memberdayakan, Semua Bisa Web3"
              </span>
            </p>
            <p className="max-w-3xl text-lg text-foreground/80">
              A mobile-first Web3 platform merging portfolio management, token/NFT trading, and social engagement into one intuitive, Bahasa-Indonesia-first app.
            </p>
          </div>
           <div className="radial-glow-bottom"></div>
        </section>

        {/* The Problem */}
        <section
          id="problem"
          className="section-gradient relative w-full overflow-hidden py-20 md:py-28 lg:py-36"
        >
          <div className="container mx-auto space-y-16 px-4">
            <div className="mx-auto max-w-3xl space-y-4 text-center">
              <Badge variant="outline" className="text-lg py-1 px-4 rounded-full border-primary/50 text-primary font-semibold">The Problem</Badge>
              <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                Web3 is Leaving Indonesia Behind
              </h2>
              <p className="text-xl text-muted-foreground">
                Despite a massive, digitally-native population, crypto adoption in Indonesia is stalled by fundamental, localized barriers that global platforms ignore.
              </p>
            </div>
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {problemPoints.map((point) => (
                <Card
                  key={point.title}
                  className="card-3d flex flex-col items-center text-center p-6"
                >
                  <CardHeader className="items-center pb-4">
                    <div className="icon-glow p-4 bg-primary/10 rounded-full">
                        {point.icon}
                    </div>
                    <CardTitle className="font-headline text-2xl pt-4">
                      {point.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-muted-foreground text-base">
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
          className="relative w-full overflow-hidden bg-background py-20 md:py-28 lg:py-36"
        >
           <div className="radial-glow-top"></div>
          <div className="container z-10 mx-auto space-y-20 px-4">
            <div className="mx-auto max-w-3xl space-y-4 text-center">
             <Badge variant="outline" className="text-lg py-1 px-4 rounded-full border-primary/50 text-primary font-semibold">Our Solution</Badge>
              <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                The Hyper-Local Super App for Web3
              </h2>
              <p className="text-xl text-muted-foreground">
                BISA Wallet is not just another wallet. It's a comprehensive ecosystem designed to solve Indonesia's unique challenges, making Web3 accessible, relevant, and simple for everyone.
              </p>
            </div>
            <div className="mx-auto grid max-w-6xl items-start gap-16 sm:grid-cols-2 md:grid-cols-4">
              {solutionPoints.map((point) => (
                <div key={point.title} className="group flex flex-col items-center gap-4 text-center">
                  <div className="icon-glow p-4 bg-primary/10 rounded-full ring-4 ring-primary/5 group-hover:ring-primary/20 transition-all duration-300">
                    {point.icon}
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-headline text-2xl font-bold">{point.title}</h3>
                    <p className="text-muted-foreground text-base">{point.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Market Opportunity */}
        <section
          id="market"
          className="section-gradient relative w-full overflow-hidden py-20 md:py-28 lg:py-36"
        >
          <div className="container mx-auto space-y-16 px-4">
            <div className="mx-auto max-w-3xl space-y-4 text-center">
              <Badge variant="outline" className="text-lg py-1 px-4 rounded-full border-primary/50 text-primary font-semibold">The Market</Badge>
              <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                A Sleeping Giant Awakens
              </h2>
              <p className="text-xl text-muted-foreground">
                Indonesia is one of the world's most promising, yet underserved, crypto markets. The potential for growth is immense.
              </p>
            </div>
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {marketStats.map((stat) => (
                <Card
                  key={stat.label}
                  className="card-3d flex flex-col items-center justify-center p-8 text-center"
                >
                  <div className="text-6xl font-bold text-primary text-glow">
                    {stat.value}
                  </div>
                  <div className="mt-4 text-2xl font-semibold">
                    {stat.label}
                  </div>
                  <p className="mt-2 text-base text-muted-foreground">
                    {stat.description}
                  </p>
                </Card>
              ))}
            </div>
          </div>
        </section>
        
        {/* Workflow Section */}
        <section
          id="workflow"
          className="relative w-full bg-background py-20 md:py-28 lg:py-36 overflow-hidden"
        >
          <div className="radial-glow-top"></div>
           <div className="radial-glow-bottom"></div>
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl space-y-4 text-center">
              <Badge variant="outline" className="text-lg py-1 px-4 rounded-full border-primary/50 text-primary font-semibold">How It Works</Badge>
              <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                From Discovery to Ownership in Seconds
              </h2>
              <p className="text-xl text-muted-foreground">
                A seamless, Bahasa-first workflow designed for the Indonesian user. Here's a real-world scenario.
              </p>
            </div>
            
            <div className="mt-20 max-w-4xl mx-auto">
              <Card className="card-3d p-8 sm:p-10">
                <CardHeader className="p-0">
                  <CardTitle className="font-headline text-3xl flex items-center gap-4">
                    <span className="flex-shrink-0 rounded-full bg-primary/10 p-3 text-primary">
                      <ShoppingBag className="h-8 w-8" />
                    </span>
                    Scenario: Buying a Local Memecoin
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0 mt-8">
                  <ol className="relative border-l-2 border-primary/20 ml-4">                  
                    <li className="mb-12 ml-10">            
                      <span className="absolute -left-5 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground ring-8 ring-background font-bold text-lg">1</span>
                      <h3 className="flex items-center mb-1 text-xl font-semibold">Buka BISA &rarr; Tab “Sosial”</h3>
                      <p className="mb-4 text-base font-normal text-muted-foreground">User opens the app and navigates to the social feed to see what's trending in their community.</p>
                    </li>
                    <li className="mb-12 ml-10">
                      <span className="absolute -left-5 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground ring-8 ring-background font-bold text-lg">2</span>
                      <h3 className="mb-1 text-xl font-semibold">Lihat Post Teman</h3>
                      <p className="text-muted-foreground text-base">Sees a post: “@Siti baru beli 5.000 $BATIK! +22% dalam 1 jam! 👉 Klik ‘Beli’”</p>
                    </li>
                    <li className="mb-12 ml-10">
                      <span className="absolute -left-5 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground ring-8 ring-background font-bold text-lg">3</span>
                      <h3 className="mb-1 text-xl font-semibold">Tekan "Beli" & Analisis</h3>
                       <p className="text-muted-foreground text-base">One-click navigates to the token page with clear, localized data: Harga Rp 210, 8k+ holders (92% Indonesian), and Rp 500 Jt liquidity.</p>
                    </li>
                     <li className="mb-12 ml-10">
                      <span className="absolute -left-5 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground ring-8 ring-background font-bold text-lg">4</span>
                      <h3 className="mb-1 text-xl font-semibold">Masukkan Jumlah (dalam Rupiah)</h3>
                       <p className="text-muted-foreground text-base">User enters Rp 50.000. App auto-routes via PancakeSwap and clearly displays the Rp 7.000 gas fee.</p>
                    </li>
                    <li className="ml-10">
                      <span className="absolute -left-5 flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground ring-8 ring-background font-bold text-lg">5</span>
                      <h3 className="mb-1 text-xl font-semibold">Konfirmasi & Selesai!</h3>
                      <p className="text-muted-foreground text-base">Confirms with a single click using their linked DANA e-wallet. The $BATIK token appears instantly in their portfolio.</p>
                    </li>
                  </ol>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Target Users Section */}
        <section
          id="users"
          className="section-gradient relative w-full overflow-hidden py-20 md:py-28 lg:py-36"
        >
          <div className="container mx-auto space-y-16 px-4">
            <div className="mx-auto max-w-3xl space-y-4 text-center">
              <Badge variant="outline" className="text-lg py-1 px-4 rounded-full border-primary/50 text-primary font-semibold">Target Audience</Badge>
              <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                Built for Every Indonesian
              </h2>
              <p className="text-xl text-muted-foreground">
                We focus on key underserved segments with the highest potential for adoption, from young enthusiasts to local business owners.
              </p>
            </div>
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5">
              {targetUsers.map((user) => (
                <Card
                  key={user.title}
                  className="card-3d flex flex-col items-center text-center p-6"
                >
                  <CardHeader className="items-center pb-4">
                    <div className="icon-glow p-4 bg-primary/10 rounded-full">
                        {user.icon}
                    </div>
                    <CardTitle className="font-headline text-xl pt-4">
                      {user.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="text-base text-muted-foreground">{user.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Analytics Section */}
        <section id="analytics" className="relative w-full bg-background py-20 md:py-28 lg:py-36 overflow-hidden">
          <div className="radial-glow-top"></div>
          <div className="container z-10 mx-auto px-4">
            <div className="mx-auto max-w-3xl space-y-4 text-center">
              <Badge variant="outline" className="text-lg py-1 px-4 rounded-full border-primary/50 text-primary font-semibold">Analytics</Badge>
              <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                Hyper-Local, Data-Driven Insights
              </h2>
              <p className="text-xl text-muted-foreground">
                BISA provides analytics built for the Indonesian market, turning complex data into simple, actionable insights in Rupiah.
              </p>
            </div>
            <div className="mt-20 grid max-w-7xl mx-auto gap-8 sm:grid-cols-2">
              {analyticsFeatures.map((feature) => (
                <Card key={feature.title} className="card-3d flex flex-col p-6">
                  <CardHeader className="flex-row items-center gap-4 space-y-0 pb-4">
                    <div className="icon-glow p-3 bg-primary/10 rounded-full">{feature.icon}</div>
                    <CardTitle className="font-headline text-2xl">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="text-muted-foreground text-base">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Business Model & Pricing */}
        <section id="pricing" className="section-gradient relative w-full overflow-hidden py-20 md:py-28 lg:py-36">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-3xl space-y-4 text-center">
               <Badge variant="outline" className="text-lg py-1 px-4 rounded-full border-primary/50 text-primary font-semibold">Business Model</Badge>
              <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                Monetization for the Indonesian Market
              </h2>
              <p className="text-xl text-muted-foreground">
                A diversified, localized revenue model focused on transaction-based fees and premium subscriptions. 80% of revenue is projected from swaps, NFT fees, and fiat markups.
              </p>
            </div>
            
            <div className="mt-20 grid max-w-sm mx-auto gap-10 lg:max-w-none lg:grid-cols-3">
              {pricingTiers.map((tier) => (
                <Card key={tier.title} className={`card-3d flex flex-col ${tier.isFeatured ? 'border-primary ring-2 ring-primary/80' : ''}`}>
                  <CardHeader className={`p-8 ${tier.isFeatured ? 'bg-primary/5' : ''}`}>
                    <div className="flex justify-between items-baseline">
                      <CardTitle className="font-headline text-3xl">{tier.title}</CardTitle>
                      {tier.isFeatured && <Badge>Paling Populer</Badge>}
                    </div>
                    <div className="flex items-baseline gap-2">
                        <span className="text-5xl font-bold tracking-tight">{tier.price}</span>
                        {tier.period && <span className="text-lg font-medium text-muted-foreground">{tier.period}</span>}
                    </div>
                    <CardDescription className="pt-2 text-base">{tier.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col justify-between p-8">
                    <ul className="space-y-4">
                      {tier.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <Check className="h-5 w-5 flex-shrink-0 text-green-500 mt-1" />
                          <span className="text-muted-foreground text-base">{feature}</span>
                        </li>
                      ))}
                    </ul>
                     <Button size="lg" className={`mt-10 w-full text-lg py-7 ${!tier.isFeatured ? 'bg-primary/80 hover:bg-primary' : ''}`} >
                       {tier.title === 'Gratis' ? 'Get Started' : 'Upgrade Now'}
                     </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
             <Separator className="my-20 bg-border/50" />
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
              {revenueStreams.slice(0, 3).map((stream) => (
                <Card
                  key={stream.title}
                  className="card-3d flex flex-col overflow-hidden p-6"
                >
                  <CardHeader className="flex-row items-center gap-4 space-y-0 pb-4">
                    <div className="icon-glow p-3 bg-primary/10 rounded-full">{stream.icon}</div>
                    <CardTitle className="font-headline text-2xl">
                      {stream.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="text-muted-foreground text-base">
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
          className="relative w-full bg-background py-20 md:py-28 lg:py-36 overflow-hidden"
        >
          <div className="radial-glow-top"></div>
           <div className="radial-glow-bottom"></div>
          <div className="container z-10 mx-auto space-y-16 px-4">
            <div className="mx-auto max-w-3xl space-y-4 text-center">
              <Badge variant="outline" className="text-lg py-1 px-4 rounded-full border-primary/50 text-primary font-semibold">The Competition</Badge>
              <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                Our Competitive Edge
              </h2>
              <p className="text-xl text-muted-foreground">
                Existing players are either too complex, too global, or too limited. BISA Wallet is the only all-in-one, hyper-local solution.
              </p>
            </div>
            <div className="grid gap-8 lg:grid-cols-3 max-w-7xl mx-auto">
              {competitors.map((competitor) => (
                <Card key={competitor.name} className="card-3d flex flex-col">
                  <CardHeader>
                    <CardTitle className="font-headline text-3xl">
                      {competitor.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col justify-between space-y-6">
                    <div>
                      <h4 className="mb-3 font-semibold text-lg">Strengths</h4>
                      <ul className="space-y-2">
                        {competitor.advantages.map((adv) => (
                          <li key={adv} className="flex items-start gap-3">
                            <Check className="h-5 w-5 text-green-500 mt-1 flex-shrink-0" />
                            <span className="text-muted-foreground text-base">{adv}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="mb-3 font-semibold text-lg">Weaknesses</h4>
                      <ul className="space-y-2">
                        {competitor.disadvantages.map((dis) => (
                          <li key={dis} className="flex items-start gap-3">
                            <X className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                            <span className="text-muted-foreground text-base">{dis}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                   <CardFooter className="bg-primary/5 mt-auto p-6">
                      <div className="flex items-start gap-4">
                        <Wallet className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                        <div>
                           <h4 className="mb-1 font-semibold text-primary/90 text-lg">BISA's Advantage</h4>
                           <p className="font-semibold text-primary text-base">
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

        {/* Weaknesses and Mitigations */}
        <section
          id="weaknesses"
          className="section-gradient relative w-full overflow-hidden py-20 md:py-28 lg:py-36"
        >
          <div className="container mx-auto space-y-16 px-4">
            <div className="mx-auto max-w-3xl space-y-4 text-center">
              <Badge variant="outline" className="text-lg py-1 px-4 rounded-full border-amber-500/50 text-amber-500 font-semibold">Risks & Mitigations</Badge>
              <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl text-amber-500/90">
                Proactively Addressing Challenges
              </h2>
              <p className="text-xl text-muted-foreground">
                We are transparent about potential weaknesses and have clear strategies to mitigate them, ensuring long-term resilience and user trust.
              </p>
            </div>
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {weaknesses.map((item) => (
                 <Card key={item.title} className="card-3d flex flex-col items-start text-left border-amber-500/20 p-6">
                  <CardHeader className="w-full p-0">
                    <div className="flex items-center gap-4">
                       <div className="icon-glow p-3 bg-amber-500/10 rounded-full before:bg-amber-500/20">
                        {item.icon}
                      </div>
                      <CardTitle className="font-headline text-2xl text-amber-500">{item.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1 p-0 mt-6">
                    <p className="text-muted-foreground font-semibold">Challenge:</p>
                    <p className="text-muted-foreground mb-4 text-base">{item.description}</p>
                     <p className="text-foreground font-semibold">Solution:</p>
                    <p className="text-foreground text-base">{item.solution}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>


        {/* Legal and Regulatory */}
        <section
          id="legal"
          className="relative w-full bg-background py-20 md:py-28 lg:py-36 overflow-hidden"
        >
          <div className="radial-glow-top"></div>
           <div className="radial-glow-bottom"></div>
          <div className="container z-10 mx-auto space-y-16 px-4">
            <div className="mx-auto max-w-3xl space-y-4 text-center">
              <Badge variant="outline" className="text-lg py-1 px-4 rounded-full border-primary/50 text-primary font-semibold">Regulatory Compliance</Badge>
              <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                Navigating Indonesia's Legal Landscape
              </h2>
              <p className="text-xl text-muted-foreground">
                Our strategy is built on a foundation of compliance, with a dedicated legal team to navigate the complexities of Indonesian regulations like PDP, Kominfo, Bappebti, and OJK.
              </p>
            </div>
            <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {legalAndRegulatory.map((item) => (
                <Card
                  key={item.title}
                  className="card-3d flex flex-col items-start text-left p-6"
                >
                  <CardHeader className="p-0">
                    <div className="flex items-center gap-4">
                       <div className="icon-glow p-3 bg-primary/10 rounded-full">
                        {item.icon}
                      </div>
                      <CardTitle className="font-headline text-2xl">{item.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1 p-0 mt-6">
                    <p className="text-muted-foreground font-semibold">Requirement:</p>
                    <p className="text-muted-foreground mb-4 text-base">{item.description}</p>
                    <p className="text-foreground font-semibold">Our Solution:</p>
                    <p className="text-foreground text-base">{item.solution}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <Testimonials />
        
        <Partners />

        {/* Contact / The Ask */}
        <section
          id="contact"
          className="section-gradient relative w-full overflow-hidden py-20 md:py-28 lg:py-36"
        >
          <div className="container mx-auto flex flex-col items-center justify-center gap-8 px-4 text-center">
            <h2 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
              Join Us in Empowering Indonesia's Digital Future
            </h2>
            <p className="max-w-3xl text-xl text-muted-foreground">
              We are seeking seed funding to scale our team, accelerate user acquisition, and solidify our position as the leading Web3 platform in Indonesia. Let's build the future together.
            </p>
            <Button size="lg" className="shadow-lg hover:shadow-primary/40 transition-shadow text-xl py-8 px-12">
              <a href="mailto:invest@bisawallet.com">Contact Us to Invest</a>
            </Button>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
