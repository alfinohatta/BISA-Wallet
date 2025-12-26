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
import { Check, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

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
    {
      icon: <Smartphone className="h-8 w-8 text-primary" />,
      title: 'New Crypto Users',
      description:
        'First-time investors seeking simplicity, a user-friendly interface, and guidance in their native language.',
    },
  ];

  const services = [
    {
      icon: <Wallet className="h-8 w-8 text-primary" />,
      title: 'Unified Portfolio in Rupiah',
      description:
        'Sync assets from Ethereum, BNB Chain, Polygon, and Indodax Chain. See your total portfolio value in Indonesian Rupiah (IDR) for a clear, localized financial overview.',
    },
    {
      icon: <ArrowRightLeft className="h-8 w-8 text-primary" />,
      title: 'BISA Sosial Feed',
      description:
        'Discover trending local tokens and NFTs. Follow friends and influencers to see their trades and insights in real-time. Act on social trends instantly.',
    },
    {
      icon: <ShieldCheck className="h-8 w-8 text-primary" />,
      title: 'Fortified Security',
      description:
        'Login with biometrics (fingerprint/Face ID). Your private keys are stored securely on-device and are never exposed, giving you full control and peace of mind.',
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: 'Built for Indonesia',
      description:
        'A complete Bahasa Indonesia interface, KYC Lite with NIK & selfie, and direct integration with GoPay, OVO, and DANA for seamless fiat on-ramps.',
    },
    {
      icon: <LineChart className="h-8 w-8 text-primary" />,
      title: 'Localized Market Analytics',
      description:
        'Track the "Indo Buzz Index" for social trends and get sentiment analysis in Bahasa Indonesia to make informed decisions without language barriers.',
    },
    {
      icon: <BookUser className="h-8 w-8 text-primary" />,
      title: 'Simplified Regulation & Tax',
      description:
        'Generate OJK-compliant tax reports with one click. Use the optional "Halal Mode" to filter for Sharia-compliant tokens, respecting cultural and religious values.',
    },
  ];

  const analyticsFeatures = [
    {
      icon: <TrendingUp className="h-8 w-8 text-primary" />,
      title: 'Local Token Performance',
      description:
        'View price charts (1h-1yr) in Rupiah and track the "Indo Buzz Index," which measures social volume and on-chain activity for Indonesian tokens.',
    },
    {
      icon: <BarChart className="h-8 w-8 text-primary" />,
      title: 'Portfolio Analytics (IDR)',
      description:
        'See your total asset value and ROI calculated in Indonesian Rupiah. Export OJK-compliant CSV reports for easy tax filing, simplifying your financial management.',
    },
    {
      icon: <Layers className="h-8 w-8 text-primary" />,
      title: 'NFT Analytics',
      description:
        'Analyze local NFT collections with floor prices in IDR and check rarity rankings for curated collections like Digital Batik, giving you an edge in the NFT market.',
    },
    {
      icon: <FileText className="h-8 w-8 text-primary" />,
      title: 'Social Sentiment Analysis',
      description:
        'Leverage our AI to understand market sentiment from social media posts in Bahasa Indonesia, providing you with a qualitative edge for your trading strategy.',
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

  const competitors = [
    {
      name: 'Tokocrypto',
      advantages: ['Terregulasi Bappebti', 'Support IDR langsung'],
      disadvantages: ['Tidak ada fitur sosial', 'UI rumit bagi pemula'],
      bisaAdvantage: 'BISA Sosial, UX super-simple, NFT lokal.',
    },
    {
      name: 'Binance Indonesia',
      advantages: ['500+ aset', 'Staking', 'Chart canggih'],
      disadvantages: [
        'UI dalam Bahasa Inggris',
        'Tidak ada integrasi e-wallet lokal',
      ],
      bisaAdvantage: '100% Bahasa Indonesia, beli dengan GoPay/DANA 1-klik.',
    },
    {
      name: 'Indodax',
      advantages: ['Pertukaran pertama Indonesia', 'P2P IDR'],
      disadvantages: ['Tidak ada wallet terintegrasi', 'Tidak support NFT'],
      bisaAdvantage: 'Dompet + exchange + NFT dalam satu app!',
    },
  ];

  const legalAspects = [
    {
      icon: <Landmark className="h-8 w-8 text-primary" />,
      title: 'Lisensi Bappebti',
      description:
        'Mengajukan lisensi Crypto Asset Service Provider (CASP) dan hanya mendaftarkan token yang terdaftar di Bappebti.',
    },
    {
      icon: <FileText className="h-8 w-8 text-primary" />,
      title: 'Pelaporan OJK',
      description:
        'BISA Pro secara otomatis menghasilkan laporan pajak (Form 1770) yang sesuai dengan peraturan OJK.',
    },
    {
      icon: <BadgeCheck className="h-8 w-8 text-primary" />,
      title: 'Sharia Compliance',
      description:
        'Mode Halal opsional hanya menampilkan token "halal" yang diverifikasi oleh Dewan Syariah BISA.',
    },
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: 'AML/CFT',
      description:
        'KYC untuk on-ramp fiat; pemantauan transaksi mencurigakan melalui Sumsub.',
    },
    {
      icon: <Network className="h-8 w-8 text-primary" />,
      title: 'Data Residency',
      description:
        'Semua data pengguna disimpan di AWS Jakarta Region, memenuhi undang-undang data lokal.',
    },
    {
      icon: <ListFilter className="h-8 w-8 text-primary" />,
      title: 'Token Listings',
      description:
        'Token baru ditinjau oleh Tim Kepatuhan BISA sebelum didaftarkan. Token penipuan (rug-pull) langsung dihapus.',
    },
  ];

  const weaknesses = [
    {
      icon: <ThumbsDown className="h-8 w-8 text-destructive" />,
      title: 'Konektivitas Internet',
      description: '30% of users in Indonesia face unstable internet. Our Offline Mode allows viewing portfolios even without a stable connection, a common issue in many regions.',
    },
    {
      icon: <Clock className="h-8 w-8 text-destructive" />,
      title: 'KYC Lambat',
      description: 'NIK verification can take 24-48 hours. We are integrating e-KTP for instant verification to address these delays.',
    },
    {
      icon: <Link className="h-8 w-8 text-destructive" />,
      title: 'Dukungan Chain Terbatas',
      description: 'Currently, we only support BNB Chain, Polygon, and Ethereum. Support for Indodax Chain is in active development to expand your asset options.',
    },
    {
      icon: <MessageCircleWarning className="h-8 w-8 text-destructive" />,
      title: 'Spam di Feed Sosial',
      description: 'Memecoin promotions can flood the feed. A "Friends Only" filter and AI-based anti-spam algorithms are being implemented to clean up your feed.',
    },
    {
      icon: <Moon className="h-8 w-8 text-destructive" />,
      title: 'Permintaan Mode Halal',
      description: 'In response to user demand, a "Halal Mode" is being developed to filter for Sharia-compliant tokens, respecting the needs of Muslim users.',
    },
    {
      icon: <Laptop className="h-8 w-8 text-destructive" />,
      title: 'Tidak Ada Versi Desktop',
      description: 'A web application for professional traders is planned for Q4-2025 to provide a comprehensive desktop experience.',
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
              BISA Wallet adalah dompet Web3 mobile-first yang dibuat untuk
              Indonesia. Kami memecahkan hambatan lokal seperti kompleksitas
              bahasa, integrasi pembayaran, dan ketidakpastian regulasi untuk
              membuat kripto dapat diakses oleh semua orang.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button size="lg" asChild>
                <a href="#services">Jelajahi Fitur</a>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <a href="#about">Cara Kerjanya</a>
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
                Dibangun untuk Setiap Orang Indonesia
              </h2>
              <p className="text-lg text-muted-foreground">
                Dari penggemar kripto muda hingga pemilik bisnis lokal, BISA
                Wallet memberdayakan semua orang Indonesia untuk berpartisipasi
                dalam ekonomi digital.
              </p>
            </div>
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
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
                  Dari Postingan Sosial menjadi Aset dalam Sekejap
                </h2>
                <p className="text-lg text-muted-foreground">
                  Lihat apa yang diperdagangkan teman Anda di feed "BISA Sosial"
                  dan bertindaklah secara instan. BISA Wallet mengintegrasikan
                  penemuan sosial dengan perdagangan satu klik yang kuat. Begini
                  cara kerjanya.
                </p>
              </div>
              <div className="flex flex-col gap-6 rounded-lg bg-card p-6 text-card-foreground shadow-md">
                <div className="space-y-1">
                  <h3 className="font-headline text-lg font-semibold">
                    1. Temukan di "BISA Sosial"
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Lihat postingan teman: "@Siti baru saja membeli 5.000
                    $BATIK! +22% dalam 1 jam!" dan ketuk 'Beli'.
                  </p>
                </div>
                <div className="space-y-1">
                  <h3 className="font-headline text-lg font-semibold">
                    2. Analisis Wawasan Lokal
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Lihat halaman token dengan harga dalam Rupiah, data
                    likuiditas, dan statistik pemegang, seperti "92% pemegang
                    dari Indonesia!".
                  </p>
                </div>
                <div className="space-y-1">
                  <h3 className="font-headline text-lg font-semibold">
                    3. Beli dengan E-Wallet
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Masukkan jumlah dalam IDR (mis., Rp 50.000). Konfirmasi
                    pembelian Anda dengan sekali klik menggunakan GoPay, OVO, atau
                    DANA.
                  </p>
                </div>
                <div className="space-y-1">
                  <h3 className="font-headline text-lg font-semibold">
                    4. Miliki Aset Anda
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Token baru Anda langsung muncul di portofolio Anda.
                    Perdagangan Anda dibagikan ke feed Anda (opsional).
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
                Dompet yang Didesain Ulang untuk Indonesia
              </h2>
              <p className="text-lg text-muted-foreground">
                Kami memecahkan tantangan lokal dengan fitur yang dirancang
                khusus untuk pasar Indonesia, membuat Web3 dapat diakses oleh
                semua orang.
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
                Keputusan Berbasis Data, Dilokalkan untuk Anda
              </h2>
              <p className="text-lg text-muted-foreground">
                BISA menyediakan analitik yang berfokus pada Indonesia untuk
                membantu Anda membuat keputusan investasi yang lebih cerdas,
                semua dengan harga dalam Rupiah.
              </p>
            </div>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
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
                Harga yang Masuk Akal
              </h2>
              <p className="text-lg text-muted-foreground">
                Pilih paket yang sesuai dengan kebutuhan Anda. Semua harga dalam
                Rupiah.
              </p>
            </div>
            <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-3">
              {pricingTiers.map((tier) => (
                <Card
                  key={tier.name}
                  className={`flex flex-col ${
                    tier.name === 'BISA Pro' ? 'border-primary shadow-2xl' : ''
                  } bg-card`}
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

        {/* Competitors Section */}
        <section
          id="competitors"
          className="w-full bg-background py-16 md:py-24 lg:py-32"
        >
          <div className="container mx-auto space-y-12 px-4">
            <div className="mx-auto max-w-3xl space-y-4 text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Keunggulan BISA Dibanding Kompetitor
              </h2>
              <p className="text-lg text-muted-foreground">
                Lihat bagaimana BISA Wallet memberikan nilai lebih dibandingkan
                dengan platform lain di pasar Indonesia.
              </p>
            </div>
            <div className="grid gap-8 lg:grid-cols-3">
              {competitors.map((competitor) => (
                <Card key={competitor.name} className="flex flex-col bg-card">
                  <CardHeader>
                    <CardTitle className="font-headline text-2xl">
                      {competitor.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col justify-between space-y-6">
                    <div>
                      <h4 className="mb-2 font-semibold">Kelebihan</h4>
                      <ul className="space-y-2">
                        {competitor.advantages.map((adv) => (
                          <li key={adv} className="flex items-start gap-2">
                            <Check className="h-5 w-5 text-green-500 mt-1" />
                            <span className="text-muted-foreground">{adv}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="mb-2 font-semibold">Kekurangan</h4>
                      <ul className="space-y-2">
                        {competitor.disadvantages.map((dis) => (
                          <li key={dis} className="flex items-start gap-2">
                            <X className="h-5 w-5 text-red-500 mt-1" />
                            <span className="text-muted-foreground">{dis}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="mb-2 font-semibold">Keunggulan BISA</h4>
                      <div className="flex items-start gap-2">
                        <Wallet className="h-5 w-5 text-primary mt-1" />
                        <p className="font-bold text-primary">
                          {competitor.bisaAdvantage}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Weaknesses Section */}
        <section
          id="weaknesses"
          className="w-full bg-secondary py-16 md:py-24 lg:py-32"
        >
          <div className="container mx-auto space-y-12 px-4">
            <div className="mx-auto max-w-3xl space-y-4 text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Transparansi &amp; Solusi Kami
              </h2>
              <p className="text-lg text-muted-foreground">
                Kami secara terbuka mengakui area untuk perbaikan dan secara aktif bekerja pada solusi untuk meningkatkan pengalaman Anda.
              </p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {weaknesses.map((weakness) => (
                <Card
                  key={weakness.title}
                  className="flex flex-col bg-card text-center transition-all hover:shadow-lg hover:-translate-y-1"
                >
                  <CardHeader className="items-center pb-4">
                    {weakness.icon}
                    <CardTitle className="font-headline text-xl pt-2">
                      {weakness.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="text-muted-foreground">
                      {weakness.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Legal & Regulatory Section */}
        <section
          id="legal"
          className="w-full bg-background py-16 md:py-24 lg:py-32"
        >
          <div className="container mx-auto space-y-12 px-4">
            <div className="mx-auto max-w-3xl space-y-4 text-center">
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Aspek Hukum &amp; Regulasi
              </h2>
              <p className="text-lg text-muted-foreground">
                Kami berkomitmen untuk mematuhi peraturan di Indonesia demi
                keamanan dan kepercayaan pengguna.
              </p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {legalAspects.map((aspect) => (
                <Card
                  key={aspect.title}
                  className="flex flex-col bg-card text-center transition-all hover:shadow-lg hover:-translate-y-1"
                >
                  <CardHeader className="items-center pb-4">
                    {aspect.icon}
                    <CardTitle className="font-headline text-xl pt-2">
                      {aspect.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <p className="text-muted-foreground">
                      {aspect.description}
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
