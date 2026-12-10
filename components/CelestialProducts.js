import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, CheckCircle2, Globe, Smartphone } from 'lucide-react';
import { getCelestialProducts } from '../data/projects';

const display = { fontFamily: 'Bricolage Grotesque, sans-serif' };
const body = { fontFamily: 'Albert Sans, sans-serif' };

function ProductCover({ product, title, compact }) {
  const tint = { backgroundColor: `${product.accent || '#f97316'}14` };

  if (product.coverType === 'phone') {
    return (
      <div className={`relative flex items-start justify-center overflow-hidden pt-6 ${compact ? 'h-52' : 'h-64 sm:h-72'}`} style={tint}>
        <div className={`relative overflow-hidden rounded-[1.6rem] border-[6px] border-gray-900 bg-gray-900 shadow-2xl transition-transform duration-500 group-hover:-translate-y-1 ${compact ? 'w-32' : 'w-40 sm:w-44'}`}>
          <div className="relative aspect-[9/19]">
            <Image src={product.cover} alt={`${title} app screen`} fill sizes="180px" className="object-cover object-top" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative flex items-start justify-center overflow-hidden px-6 pt-6 ${compact ? 'h-52' : 'h-64 sm:h-72'}`} style={tint}>
      <div className="w-full max-w-md overflow-hidden rounded-t-xl border border-b-0 border-gray-200 bg-white shadow-2xl transition-transform duration-500 group-hover:-translate-y-1 dark:border-gray-700">
        <div className="flex items-center gap-1.5 border-b border-gray-200 bg-gray-50 px-3 py-2 dark:border-gray-700 dark:bg-gray-800">
          <span className="h-2 w-2 rounded-full bg-red-400" />
          <span className="h-2 w-2 rounded-full bg-yellow-400" />
          <span className="h-2 w-2 rounded-full bg-green-400" />
          <span className="ml-2 truncate text-[10px] text-gray-500 dark:text-gray-400" style={body}>{product.website ? new URL(product.website).hostname : product.websiteLabel}</span>
        </div>
        <div className="relative aspect-[16/9]">
          <Image src={product.cover} alt={`${title} website`} fill sizes="(max-width: 768px) 90vw, 450px" className="object-cover object-top" />
        </div>
      </div>
    </div>
  );
}

function StoreLinks({ app }) {
  if (!app?.playStoreUrl && !app?.appStoreUrl) return null;
  return (
    <div className="flex flex-wrap items-center gap-2">
      {app.playStoreUrl && (
        <a href={app.playStoreUrl} target="_blank" rel="noopener noreferrer" aria-label="Get it on Google Play" className="inline-flex h-10 transition hover:opacity-90">
          <img src="/images/stores/google-play-badge.png" alt="Get it on Google Play" className="h-10 w-auto" width={135} height={40} />
        </a>
      )}
      {app.appStoreUrl && (
        <a href={app.appStoreUrl} target="_blank" rel="noopener noreferrer" aria-label="Download on the App Store" className="inline-flex h-10 transition hover:opacity-90">
          <img src="/images/stores/app-store-badge.svg" alt="Download on the App Store" className="h-10 w-auto" width={120} height={40} />
        </a>
      )}
    </div>
  );
}

function productWebsite(project) {
  return project.siteStatus === 'inactive' ? null : project.product.website || null;
}

export function ProductCard({ project, compact = false, index = 0 }) {
  const { product } = project;
  const website = productWebsite(project);
  const isMobile = product.platforms?.some((p) => p === 'Android' || p === 'iOS');
  const PlatformIcon = isMobile ? Smartphone : Globe;

  return (
    <motion.article
      id={compact ? undefined : project.slug}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="group flex h-full scroll-mt-28 flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl dark:border-gray-800 dark:bg-gray-900"
    >
      <ProductCover product={product} title={product.name} compact={compact} />

      <div className={`flex flex-1 flex-col ${compact ? 'p-5' : 'p-6 sm:p-8'}`}>
        <div className="mb-3 flex items-center gap-3">
          <img
            src={product.icon}
            alt={`${product.name} icon`}
            width={44}
            height={44}
            className="h-11 w-11 shrink-0 rounded-xl object-cover ring-1 ring-black/5 dark:ring-white/10"
          />
          <div className="min-w-0">
            <h3 className={`${compact ? 'text-lg' : 'text-xl sm:text-2xl'} font-bold leading-tight text-gray-900 dark:text-white`} style={display}>
              {product.name}
            </h3>
            <p className="flex items-center gap-1 text-xs font-medium text-gray-500 dark:text-gray-400" style={body}>
              <PlatformIcon className="h-3.5 w-3.5" />
              {product.platforms?.join(' · ')}
            </p>
          </div>
        </div>

        <p className={`text-gray-600 dark:text-gray-300 ${compact ? 'text-sm' : 'text-base'} leading-relaxed`} style={body}>
          {product.tagline}
        </p>

        {!compact && product.highlights?.length > 0 && (
          <ul className="mt-5 space-y-2">
            {product.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-gray-700 dark:text-gray-200" style={body}>
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                {item}
              </li>
            ))}
          </ul>
        )}

        <div className={`mt-auto flex flex-col gap-4 ${compact ? 'pt-5' : 'pt-6'}`}>
          {!compact && <StoreLinks app={project.app} />}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold" style={body}>
            {website && (
              <a
                href={website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-orange-600 transition-colors hover:text-orange-700 dark:text-orange-400 dark:hover:text-orange-300"
              >
                {product.websiteLabel || 'Visit website'}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            <Link
              href={`/portfolio/${project.slug}`}
              className="inline-flex items-center gap-1 text-gray-700 transition-colors hover:text-orange-600 dark:text-gray-300 dark:hover:text-orange-400"
            >
              Case study
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          {!compact && website && product.websiteNote && (
            <p className="text-xs text-gray-500 dark:text-gray-400" style={body}>{product.websiteNote}</p>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function ProductRow({ project, index = 0 }) {
  const { product } = project;
  const website = productWebsite(project);
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="flex items-center gap-4 rounded-2xl border border-gray-200 bg-white p-4 transition-shadow hover:shadow-lg dark:border-gray-800 dark:bg-gray-900"
    >
      <img src={product.icon} alt={`${product.name} icon`} width={48} height={48} className="h-12 w-12 shrink-0 rounded-xl object-cover ring-1 ring-black/5 dark:ring-white/10" />
      <div className="min-w-0 flex-1">
        <h3 className="text-base font-bold text-gray-900 dark:text-white" style={display}>{product.name}</h3>
        <p className="line-clamp-1 text-sm text-gray-600 dark:text-gray-400" style={body}>{product.tagline}</p>
      </div>
      <div className="flex shrink-0 items-center gap-3 text-sm font-semibold" style={body}>
        {website && (
          <a href={website} target="_blank" rel="noopener noreferrer" aria-label={`Open ${product.name}`} className="text-orange-600 hover:text-orange-700 dark:text-orange-400">
            <ArrowUpRight className="h-5 w-5" />
          </a>
        )}
        <Link href={`/portfolio/${project.slug}`} aria-label={`${product.name} case study`} className="text-gray-700 hover:text-orange-600 dark:text-gray-300 dark:hover:text-orange-400">
          <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    </motion.div>
  );
}

export function CelestialProductsSection() {
  const products = getCelestialProducts();
  if (products.length === 0) return null;
  const flagships = products.filter((p) => p.product.flagship);
  const others = products.filter((p) => !p.product.flagship);

  return (
    <section className="border-t border-gray-100 bg-white py-20 dark:border-gray-900 dark:bg-gray-950 sm:py-24" aria-labelledby="celestial-products-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <span
              className="mb-5 inline-block rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange-500 dark:text-orange-400"
              style={body}
            >
              Celestial Products
            </span>
            <h2 id="celestial-products-heading" className="text-3xl font-bold text-gray-900 dark:text-white md:text-4xl lg:text-5xl" style={display}>
              Products we build and run ourselves
            </h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300" style={body}>
              Beyond client work, we ship our own apps for Ghana — designed, built and maintained in-house by Celestial Web Solutions.
            </p>
          </div>
          <Link
            href="/products"
            className="group inline-flex shrink-0 items-center text-sm font-semibold text-orange-500 transition-colors hover:text-orange-600 dark:text-orange-400 dark:hover:text-orange-300"
            style={body}
          >
            View all products
            <ArrowRight size={16} className="ml-1.5 transition-transform group-hover:translate-x-0.5" strokeWidth={2.35} />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {flagships.map((project, index) => (
            <ProductCard key={project.slug} project={project} compact index={index} />
          ))}
        </div>
        {others.length > 0 && (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {others.map((project, index) => (
              <ProductRow key={project.slug} project={project} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default CelestialProductsSection;
