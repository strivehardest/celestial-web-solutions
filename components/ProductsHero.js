import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, Boxes, Globe, MapPin, Smartphone } from 'lucide-react';

const display = { fontFamily: 'Bricolage Grotesque, sans-serif' };
const body = { fontFamily: 'Albert Sans, sans-serif' };
const ease = [0.22, 1, 0.36, 1];

function FlagshipTile({ project, delay, floatDelay, className = '' }) {
  const reduceMotion = useReducedMotion();
  const { product } = project;
  const isMobile = product.platforms?.some((p) => p === 'Android' || p === 'iOS');
  const PlatformIcon = isMobile ? Smartphone : Globe;

  return (
    <div className={className}>
      <motion.a
        href={`#${project.slug}`}
        initial={{ opacity: 0, y: 28, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, delay, ease }}
        className="group relative block"
        aria-label={`Jump to ${product.name}`}
      >
        <motion.div
          animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
          transition={
            reduceMotion
              ? undefined
              : {
                  duration: 6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: floatDelay,
                }
          }
          className="rounded-[2rem] border border-gray-200 bg-white p-5 shadow-[0_30px_60px_-30px_rgba(17,24,39,0.35)] transition-colors duration-300 group-hover:border-orange-300 dark:border-gray-800 dark:bg-gray-900 dark:group-hover:border-orange-500/60 sm:p-6"
        >
          <img
            src={product.icon}
            alt={`${product.name} app icon`}
            width={128}
            height={128}
            className="h-20 w-20 rounded-[1.4rem] object-cover shadow-lg ring-1 ring-black/5 transition-transform duration-500 group-hover:scale-105 sm:h-28 sm:w-28 sm:rounded-[1.75rem] dark:ring-white/10"
          />
          <p className="mt-4 text-lg font-bold leading-tight text-gray-950 dark:text-white sm:text-2xl" style={display}>
            {product.name}
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-gray-500 dark:text-gray-400 sm:text-sm" style={body}>
            <PlatformIcon className="h-3.5 w-3.5" />
            {product.platforms?.join(' · ')}
          </p>
          <p className="mt-3 hidden text-sm leading-relaxed text-gray-600 dark:text-gray-300 sm:block" style={body}>
            {product.highlights?.[0]}
          </p>
        </motion.div>
      </motion.a>
    </div>
  );
}

export default function ProductsHero({ products }) {
  const flagships = products.filter((p) => p.product.flagship);
  const others = products.filter((p) => !p.product.flagship);
  const [first, second] = flagships;

  return (
    <section className="relative overflow-hidden border-b border-gray-100 bg-white pb-16 pt-28 dark:border-gray-900 dark:bg-gray-950 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35] dark:opacity-[0.15]"
        style={{
          backgroundImage: 'radial-gradient(#d6d3d1 1px, transparent 1px)',
          backgroundSize: '22px 22px',
        }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:px-8">
        <div>
          <div className="mb-6 flex items-center justify-between gap-4">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease }}
              className="inline-flex items-center gap-2 rounded-full border border-orange-500/25 bg-orange-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-orange-600 dark:text-orange-400"
              style={body}
            >
              <Boxes className="h-3.5 w-3.5" />
              Celestial Products
            </motion.span>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.15, ease }}
              className="flex -space-x-3 lg:hidden"
              aria-hidden
            >
              {flagships.map((project) => (
                <img
                  key={project.slug}
                  src={project.product.icon}
                  alt=""
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-2xl object-cover shadow-lg ring-4 ring-white dark:ring-gray-950"
                />
              ))}
            </motion.div>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease }}
            className="text-[2.6rem] font-bold leading-[1.05] tracking-tight text-gray-950 dark:text-white sm:text-6xl lg:text-7xl"
            style={display}
          >
            Products built by <span className="text-orange-500">Celestial</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-gray-600 dark:text-gray-300 sm:text-xl"
            style={body}
          >
            Beyond client work, we design, ship and run our own software for Ghana — from{' '}
            <strong className="font-semibold text-gray-900 dark:text-white">SikaLens</strong>, the offline MoMo tracker on Google Play and
            the App Store, to <strong className="font-semibold text-gray-900 dark:text-white">GhanaLogos</strong>, the library of official
            Ghanaian brand logos.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#products"
              className="group inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
              style={body}
            >
              Explore products
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <Link
              href="/request-a-service"
              className="group inline-flex items-center gap-2 rounded-full border border-gray-900 px-6 py-3 text-sm font-semibold text-gray-900 transition-colors hover:bg-gray-50 dark:border-white dark:text-white dark:hover:bg-white/10"
              style={body}
            >
              Build yours with us
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.36 }}
            className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-gray-600 dark:text-gray-400"
            style={body}
          >
            <div className="flex items-baseline gap-1.5">
              <dt className="sr-only">Live products</dt>
              <dd className="text-2xl font-bold text-gray-950 dark:text-white" style={display}>
                {products.length}
              </dd>
              <span>live products</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Smartphone className="h-4 w-4 text-orange-500" />
              <span>Web, Android &amp; iOS</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-orange-500" />
              <span>Made in Ghana</span>
            </div>
          </motion.dl>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 -z-0 h-[22rem] w-[22rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-orange-500/20 sm:h-[30rem] sm:w-[30rem]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 h-[14rem] w-[14rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-orange-500/30 sm:h-[19rem] sm:w-[19rem]"
          />

          <div className="relative grid grid-cols-2 gap-4 sm:gap-6">
            {first && <FlagshipTile project={first} delay={0.2} floatDelay={0} className="sm:-translate-y-6" />}
            {second && <FlagshipTile project={second} delay={0.32} floatDelay={1.4} className="translate-y-6 sm:translate-y-10" />}
          </div>

          {others.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5, ease }}
              className="relative mt-14 sm:mt-16"
            >
              <p
                className="mb-3 text-center text-xs font-semibold uppercase tracking-[0.14em] text-gray-500 dark:text-gray-400"
                style={body}
              >
                Also from Celestial
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {others.map((project) => (
                  <a
                    key={project.slug}
                    href={`#${project.slug}`}
                    className="inline-flex items-center gap-2.5 rounded-full border border-gray-200 bg-white py-1.5 pl-1.5 pr-4 text-sm font-semibold text-gray-800 shadow-sm transition-colors hover:border-orange-300 hover:text-orange-600 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-200 dark:hover:border-orange-500/60"
                    style={body}
                  >
                    <img src={project.product.icon} alt="" width={32} height={32} className="h-8 w-8 rounded-full object-cover" />
                    {project.product.name}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
