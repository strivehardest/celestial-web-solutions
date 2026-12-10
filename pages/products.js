import Head from 'next/head';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Boxes, MapPin, ShieldCheck, Wrench } from 'lucide-react';
import { getCelestialProducts } from '../data/projects';
import { ProductCard } from '../components/CelestialProducts';
import GlassButton from '../components/GlassButton';
import WhatsAppButton from '../components/WhatsAppButton';

const BASE_URL = 'https://www.celestialwebsolutions.net';
const PAGE_URL = `${BASE_URL}/products`;
const TITLE = 'Celestial Products — Apps Built by Celestial Web Solutions';
const DESCRIPTION =
  'Products built and owned by Celestial Web Solutions: SikaLens, the offline MoMo & bank tracker for Ghana on Google Play and the App Store, and GhanaLogos, the library of official Ghanaian brand logos in SVG & PNG.';

const display = { fontFamily: 'Bricolage Grotesque, sans-serif' };
const body = { fontFamily: 'Albert Sans, sans-serif' };

const PILLARS = [
  { icon: MapPin, title: 'Made for Ghana', text: 'Mobile Money, GH₵ pricing and local use cases come first in everything we ship.' },
  { icon: Wrench, title: 'Built in-house', text: 'Designed, engineered and maintained by the same team that builds our client projects.' },
  { icon: ShieldCheck, title: 'Battle-tested stack', text: 'The tools we trust for clients — Next.js, React Native, Sanity and Paystack — run our own products.' },
];

function absolute(src) {
  if (!src) return undefined;
  return src.startsWith('http') ? src : `${BASE_URL}${src}`;
}

function buildJsonLd(products) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Celestial Web Solutions products',
    url: PAGE_URL,
    numberOfItems: products.length,
    itemListElement: products.map((project, index) => {
      const { product } = project;
      const sameAs = [project.app?.playStoreUrl, project.app?.appStoreUrl].filter(Boolean);
      return {
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': product.type || 'SoftwareApplication',
          name: product.name,
          description: product.tagline,
          url: product.website || project.link,
          image: absolute(product.cover),
          applicationCategory: product.applicationCategory,
          operatingSystem: product.operatingSystem,
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'GHS' },
          ...(sameAs.length > 0 && { sameAs }),
          creator: { '@type': 'Organization', name: 'Celestial Web Solutions', url: BASE_URL },
          publisher: { '@type': 'Organization', name: 'Celestial Web Solutions', url: BASE_URL },
        },
      };
    }),
  };
}

export default function ProductsPage() {
  const products = getCelestialProducts();
  const ogImage = absolute(products.find((p) => p.slug === 'ghana-logos')?.image || '/logo.png');

  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <meta
          name="keywords"
          content="Celestial Web Solutions products, SikaLens, GhanaLogos, Ghana logos, MoMo tracker Ghana, Ghana apps, made in Ghana software"
        />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:site_name" content="Celestial Web Solutions" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={TITLE} />
        <meta name="twitter:description" content={DESCRIPTION} />
        <meta name="twitter:image" content={ogImage} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(products)) }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
                { '@type': 'ListItem', position: 2, name: 'Products', item: PAGE_URL },
              ],
            }),
          }}
        />
      </Head>

      <div className="min-h-screen bg-white dark:bg-gray-950">
        <section className="relative overflow-hidden bg-gray-950 pb-20 pt-36 sm:pb-24 sm:pt-40">
          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-orange-500/20 blur-3xl" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
              <span
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/15 px-4 py-2 text-sm font-semibold text-orange-400"
                style={body}
              >
                <Boxes className="h-4 w-4" />
                CELESTIAL PRODUCTS
              </span>
              <h1 className="mb-6 text-4xl font-bold leading-tight text-white md:text-6xl" style={display}>
                Products built and owned by <span className="text-orange-400">Celestial Web Solutions</span>
              </h1>
              <p className="max-w-2xl text-lg leading-relaxed text-gray-300 sm:text-xl" style={body}>
                We don&rsquo;t only build for clients — we launch and run our own software for Ghana. Explore our live apps,
                try them for free, and read how each one was built.
              </p>
              <p className="mt-6 text-sm font-semibold text-gray-400" style={body}>
                {products.length} live {products.length === 1 ? 'product' : 'products'} ·{' '}
                {products.map((p) => p.product.name).join(' · ')}
              </p>
            </motion.div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {products.map((project, index) => (
              <ProductCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        </section>

        <section className="border-y border-gray-200 bg-gray-50 py-16 dark:border-gray-800 dark:bg-gray-900">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
            {PILLARS.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex items-start gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-500 text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white" style={display}>{title}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-gray-600 dark:text-gray-300" style={body}>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
          <h2 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white md:text-4xl" style={display}>
            Have a product idea of your own?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-gray-600 dark:text-gray-300" style={body}>
            The team behind SikaLens and GhanaLogos can design, build and launch your web platform or mobile app.
            See more of our work in the <Link href="/portfolio" className="font-semibold text-orange-600 underline underline-offset-4 dark:text-orange-400">portfolio</Link>.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <GlassButton href="/request-a-service" variant="solid">Request a Service</GlassButton>
            <GlassButton href="/schedule-a-call" variant="dark">Schedule a Call</GlassButton>
          </div>
        </section>
      </div>

      <WhatsAppButton />
    </>
  );
}
