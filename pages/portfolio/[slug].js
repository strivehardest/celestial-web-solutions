// ProjectVideo component for YouTube walkthrough
const ProjectVideo = ({ project }) => {
  if (!project.youtubeId) return null;

  const embedUrl = `https://www.youtube.com/embed/${project.youtubeId}?rel=0&modestbranding=1&color=white`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.18 }}
    >
      {/* Section header */}
      <div className="flex items-center gap-3 mb-6">
        <h2
          className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white"
          style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
        >
          Project Walkthrough
        </h2>
        <span className="flex items-center gap-1.5 px-2.5 py-1 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-xs font-semibold rounded-full">
          <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
          </svg>
          YouTube
        </span>
      </div>

      {/* iMac frame with YouTube embed */}
      <div
        className="rounded-2xl overflow-hidden shadow-2xl"
        style={{ background: '#1a1a1a', padding: '10px 10px 0' }}
      >
        {/* Mac traffic lights */}
        <div className="flex items-center gap-1.5 px-3 pb-3">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>

        {/* YouTube iframe — 16:9 */}
        <div className="rounded-t-xl overflow-hidden" style={{ aspectRatio: '16/9' }}>
          <iframe
            src={embedUrl}
            title={`${project.title} - Project Walkthrough`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="w-full h-full"
            style={{ border: 'none', display: 'block' }}
          />
        </div>
      </div>

      {/* YouTube channel link */}
      <div className="flex items-center justify-center gap-2 mt-3">
        <svg className="w-4 h-4 text-red-500" viewBox="0 0 24 24" fill="currentColor">
          <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
        </svg>
        <a
          href="https://youtube.com/@celestialwebsolutions"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-gray-400 dark:text-gray-500 hover:text-red-500 dark:hover:text-red-400 transition-colors"
          style={{ fontFamily: 'Albert Sans, sans-serif' }}
        >
          @celestialwebsolutions
        </a>
      </div>
    </motion.div>
  );
};

import { useRouter } from "next/router";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Head from "next/head";
import projects from "../../data/projects";
import WhatsAppButton from '../../components/WhatsAppButton';
import { ArrowRight, ArrowLeft, ExternalLink, Calendar, MapPin, User, Clock, Star, CheckCircle2, Code2, Layers, Rocket, Target, AlertCircle, Monitor, Smartphone } from 'lucide-react';

function StoreBadge({ store, href, comingSoon, onDark = false }) {
  const isPlay = store === 'play';
  const label = isPlay ? 'Google Play' : 'App Store';
  const src = isPlay
    ? '/images/stores/google-play-badge.png'
    : '/images/stores/app-store-badge.svg';
  // Identical height/width footprint for Play PNG and App Store SVG.
  // object-fill stretches both into the same box so aspect differences don't read as size mismatch.
  const badge = (
    <span className="relative block h-12 w-[145px] shrink-0 sm:h-14 sm:w-[168px]">
      <img
        src={src}
        alt={comingSoon || !href ? `${label} — Get App soon` : label}
        className={`h-full w-full object-fill ${comingSoon || !href ? 'opacity-80' : ''}`}
        width={168}
        height={56}
      />
    </span>
  );

  if (comingSoon || !href) {
    return (
      <div className="relative inline-flex pb-6" aria-label={`${label} — Get App soon`}>
        <div className="pointer-events-none select-none">{badge}</div>
        <span
          className={`absolute left-1/2 top-full z-10 mt-1 -translate-x-1/2 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
            onDark
              ? 'bg-white/15 text-white/90 ring-1 ring-white/25'
              : 'bg-orange-500/10 text-orange-600 dark:text-orange-400'
          }`}
        >
          Get App soon
        </span>
      </div>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex transition hover:opacity-90"
      aria-label={label}
    >
      {badge}
    </a>
  );
}

const ProjectAppSection = ({ project }) => {
  const app = project?.app;
  if (!app) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.22 }}
      className="rounded-2xl border border-gray-200 bg-gray-50 p-6 dark:border-gray-800 dark:bg-gray-900 sm:p-8"
    >
      <div className="mb-5 flex flex-wrap items-center gap-3">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500 text-white">
          <Smartphone className="h-5 w-5" />
        </span>
        <div>
          <h2
            className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl"
            style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
          >
            {app.title || `${project.title} App`}
          </h2>
          {app.comingSoon && !app.playStoreUrl && !app.appStoreUrl && (
            <span className="mt-1 inline-flex items-center rounded-full bg-orange-500/10 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-orange-600 dark:text-orange-400">
              Get App soon
            </span>
          )}
        </div>
      </div>

      {app.description && (
        <p className="mb-6 max-w-2xl text-gray-600 dark:text-gray-300" style={{ fontFamily: 'Albert Sans, sans-serif' }}>
          {app.description}
        </p>
      )}

      {app.platforms?.length > 0 && (
        <div className="mb-5 flex flex-wrap gap-2">
          {app.platforms.map((platform) => (
            <span
              key={platform}
              className="rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-semibold text-gray-700 dark:border-gray-700 dark:bg-gray-950 dark:text-gray-200"
            >
              {platform}
            </span>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <StoreBadge store="play" href={app.playStoreUrl} comingSoon={!app.playStoreUrl} />
        <StoreBadge store="apple" href={app.appStoreUrl} comingSoon={!app.appStoreUrl} />
        {app.link && (
          <a
            href={app.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 text-sm font-semibold text-white transition hover:bg-orange-600"
            style={{ fontFamily: 'Albert Sans, sans-serif' }}
          >
            {app.linkLabel || 'Open web app'}
            <ExternalLink className="h-4 w-4" />
          </a>
        )}
      </div>
    </motion.div>
  );
};

const GlassButton = ({ children, href, variant = 'light', className = '', external = false, onClick }) => {
  const baseStyles = "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 backdrop-blur-md border";
  const variants = {
    light: "bg-white/20 hover:bg-white/30 text-white border-white/30 hover:border-white/50 shadow-lg hover:shadow-xl",
    dark: "bg-black/20 hover:bg-black/30 text-gray-900 dark:text-white border-black/20 dark:border-white/20 hover:border-black/40 dark:hover:border-white/40",
    orange: "bg-orange-500/90 hover:bg-orange-600 text-white border-orange-400/50 hover:border-orange-500 shadow-lg hover:shadow-orange-500/25",
    outline: "bg-transparent hover:bg-white/10 text-white border-white/50 hover:border-white"
  };
  const Component = href ? (external ? 'a' : Link) : 'button';
  const props = href ? (external ? { href, target: "_blank", rel: "noopener noreferrer" } : { href }) : { onClick };
  return (
    <Component {...props} className={`${baseStyles} ${variants[variant]} ${className}`} style={{ fontFamily: 'Albert Sans, sans-serif', fontWeight: 400 }}>
      {children}
    </Component>
  );
};

const DeviceMockup = ({ project }) => {
  const hasDesktop = Boolean(project.desktopImage);
  const mobileScreens = Array.isArray(project.mobileScreenshots) && project.mobileScreenshots.length > 0
    ? project.mobileScreenshots.map((shot) =>
        typeof shot === 'string'
          ? { src: shot, label: 'Mobile' }
          : { src: shot.src, label: shot.label || 'Mobile' }
      )
    : project.mobileImage
      ? [{ src: project.mobileImage, label: 'Mobile' }]
      : [];
  const hasMobile = mobileScreens.length > 0;
  const preFramed = Boolean(project.preFramed);
  const [modal, setModal] = useState({ open: false, src: '', alt: '' });

  const openModal = (src, alt) => setModal({ open: true, src, alt });
  const closeModal = () => setModal({ open: false, src: '', alt: '' });

  useEffect(() => {
    if (modal.open) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') closeModal();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        document.body.style.overflow = '';
        window.removeEventListener('keydown', handleKeyDown);
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [modal.open]);

  if (!hasDesktop && !hasMobile) return null;

  const renderPhoneShot = (shot, sizes = '25vw', widthClass = 'w-56') => (
    <div key={shot.src} className={`${widthClass} shrink-0 space-y-2`}>
      <div
        className="relative mx-auto w-full cursor-zoom-in group"
        onClick={() => openModal(shot.src, `${project.title} - ${shot.label}`)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openModal(shot.src, `${project.title} - ${shot.label}`);
          }
        }}
        aria-label={`Expand ${project.title} ${shot.label} screenshot`}
      >
        {/* Phone device frame */}
        <div className="relative rounded-[2rem] bg-gradient-to-b from-neutral-800 via-neutral-950 to-black p-[9px] shadow-2xl shadow-black/30 ring-1 ring-white/10">
          <div className="pointer-events-none absolute left-[-2px] top-[18%] h-10 w-[3px] rounded-l-full bg-neutral-700" />
          <div className="pointer-events-none absolute left-[-2px] top-[32%] h-14 w-[3px] rounded-l-full bg-neutral-700" />
          <div className="pointer-events-none absolute right-[-2px] top-[26%] h-16 w-[3px] rounded-r-full bg-neutral-700" />
          <div className="relative overflow-hidden rounded-[1.45rem] bg-black ring-1 ring-white/5">
            <div className="pointer-events-none absolute left-1/2 top-1.5 z-10 h-1.5 w-14 -translate-x-1/2 rounded-full bg-neutral-900/90" />
            <div className="relative w-full" style={{ paddingBottom: '177%' }}>
              <div className="absolute inset-0">
                <Image
                  src={shot.src}
                  alt={`${project.title} - ${shot.label}`}
                  fill
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  sizes={sizes}
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-300 group-hover:bg-black/20 pointer-events-none">
                  <div className="flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1.5 text-xs font-semibold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none">
                    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                    Click to expand
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center gap-1.5 pt-1">
        <Smartphone size={13} className="text-gray-400" />
        <span className="text-xs text-gray-400 font-medium" style={{ fontFamily: 'Albert Sans, sans-serif', fontWeight: 400 }}>
          {shot.label}
        </span>
      </div>
    </div>
  );

  // Screenshots that already include the device's own screen (status bar + system
  // nav) render flat — no synthetic bezel — so they read cleanly at their native 1:2.
  const renderFlatShot = (shot, sizes = '25vw', widthClass = 'w-56') => (
    <div key={shot.src} className={`${widthClass} shrink-0 space-y-2`}>
      <div
        className="relative mx-auto w-full cursor-zoom-in group"
        onClick={() => openModal(shot.src, `${project.title} - ${shot.label}`)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openModal(shot.src, `${project.title} - ${shot.label}`);
          }
        }}
        aria-label={`Expand ${project.title} ${shot.label} screenshot`}
      >
        <div
          className="relative w-full overflow-hidden rounded-[1.75rem] bg-black shadow-2xl shadow-black/30 ring-1 ring-black/10 dark:ring-white/10"
          style={{ aspectRatio: '1080 / 2160' }}
        >
          <Image
            src={shot.src}
            alt={`${project.title} - ${shot.label}`}
            fill
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            sizes={sizes}
          />
          <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-300 group-hover:bg-black/20 pointer-events-none">
            <div className="flex items-center gap-1.5 rounded-full bg-black/70 px-3 py-1.5 text-xs font-semibold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none">
              <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
              </svg>
              Click to expand
            </div>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center gap-1.5 pt-1">
        <Smartphone size={13} className="text-gray-400" />
        <span className="text-xs text-gray-400 font-medium" style={{ fontFamily: 'Albert Sans, sans-serif', fontWeight: 400 }}>
          {shot.label}
        </span>
      </div>
    </div>
  );

  const renderShot = preFramed ? renderFlatShot : renderPhoneShot;

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <h2
            className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white"
            style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}
          >
            {hasDesktop && hasMobile
              ? 'Desktop & Mobile Screens'
              : hasMobile
                ? (mobileScreens.length > 1 ? 'App Screenshots' : 'Mobile Screen')
                : 'Desktop Screen'}
          </h2>
          <div className="flex items-center gap-2">
            {hasDesktop && (
              <span className="flex items-center gap-1 px-2.5 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 text-xs font-semibold rounded-full">
                <Monitor size={11} /> Desktop
              </span>
            )}
            {hasMobile && (
              <span className="flex items-center gap-1 px-2.5 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 text-xs font-semibold rounded-full">
                <Smartphone size={11} /> Mobile
              </span>
            )}
          </div>
        </div>

        {hasDesktop && hasMobile ? (
          <div className="grid grid-cols-3 gap-4 items-start">

            {/* Desktop — 2/3 width */}
            <div className="col-span-2 space-y-2">
              <div
                className="relative w-full rounded-2xl overflow-hidden shadow-xl ring-1 ring-gray-200 dark:ring-gray-700 cursor-zoom-in group"
                style={{ paddingBottom: project.desktopImageAspect || '62.5%' }}
                onClick={() => openModal(project.desktopImage, `${project.title} - Desktop`)}
              >
                <div className="absolute inset-0">
                  <Image
                    src={project.desktopImage}
                    alt={`${project.title} - Desktop`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 60vw"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center pointer-events-none">
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/70 text-white text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 pointer-events-none">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                      </svg>
                      Click to expand
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center gap-1.5 pt-1">
                <Monitor size={13} className="text-gray-400" />
                <span className="text-xs text-gray-400 font-medium" style={{ fontFamily: 'Albert Sans, sans-serif', fontWeight: 400 }}>Desktop</span>
              </div>
            </div>

            {/* Mobile — 1/3 width (first shot when gallery exists) */}
            <div className="col-span-1">
              {renderShot(mobileScreens[0], '(max-width: 768px) 33vw, 20vw', 'w-full')}
            </div>
          </div>

        ) : hasDesktop ? (
          <div className="space-y-2">
            <div
              className="relative w-full rounded-2xl overflow-hidden shadow-xl ring-1 ring-gray-200 dark:ring-gray-700 cursor-zoom-in group"
              style={{ paddingBottom: project.desktopImageAspect || '56.25%' }}
              onClick={() => openModal(project.desktopImage, `${project.title} - Desktop`)}
            >
              <div className="absolute inset-0">
                <Image
                  src={project.desktopImage}
                  alt={`${project.title} - Desktop`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 60vw"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center pointer-events-none">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/70 text-white text-xs font-semibold px-3 py-1.5 rounded-full flex items-center gap-1.5 pointer-events-none">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                    Click to expand
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center gap-1.5 pt-1">
              <Monitor size={13} className="text-gray-400" />
              <span className="text-xs text-gray-400 font-medium" style={{ fontFamily: 'Albert Sans, sans-serif', fontWeight: 400 }}>Desktop</span>
            </div>
          </div>

        ) : mobileScreens.length > 1 ? (
          <div className="rounded-3xl border border-gray-200/80 bg-gradient-to-b from-gray-50 to-white p-4 dark:border-gray-800 dark:from-gray-950 dark:to-gray-900 sm:p-6">
            <p className="mb-4 text-sm text-gray-500 dark:text-gray-400" style={{ fontFamily: 'Albert Sans, sans-serif' }}>
              {preFramed
                ? 'App screenshots — swipe through the live Android build'
                : 'Store preview — swipe through framed Android screens'}
            </p>
            <div className="-mx-1 flex gap-5 overflow-x-auto px-1 pb-3 snap-x snap-mandatory">
              {mobileScreens.map((shot) => renderShot(shot, '180px', 'w-44 sm:w-52 snap-start'))}
            </div>
          </div>
        ) : (
          <div className="flex justify-center">
            {renderShot(mobileScreens[0])}
          </div>
        )}

        {hasDesktop && mobileScreens.length > 1 && (
          <div className="mt-6 -mx-4 flex gap-4 overflow-x-auto px-4 pb-2 snap-x snap-mandatory sm:mx-0 sm:px-0">
            {mobileScreens.slice(1).map((shot) => renderShot(shot, '180px', 'w-44 sm:w-52 snap-start'))}
          </div>
        )}
      </motion.div>

      {/* Modal */}
      <AnimatePresence>
        {modal.open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 cursor-pointer"
            onClick={closeModal}
          >
            <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" />

            <button
              onClick={closeModal}
              className="absolute top-5 right-5 z-20 w-12 h-12 bg-white/20 hover:bg-red-500 border-2 border-white/40 hover:border-red-400 rounded-full flex items-center justify-center text-white transition-all duration-200 hover:scale-110 shadow-lg hover:shadow-red-500/30"
              aria-label="Close modal"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 max-w-[90vw] max-h-[85vh] flex items-center justify-center group cursor-pointer"
            >
              <img
                src={modal.src}
                alt={modal.alt}
                className="max-w-full max-h-[85vh] object-contain rounded-xl shadow-2xl transition-transform duration-300 group-hover:scale-[0.98]"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 rounded-xl flex items-center justify-center pointer-events-none">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/70 text-white text-sm font-semibold px-4 py-2 rounded-full flex items-center gap-2 shadow-lg">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                  Click to close
                </div>
              </div>
            </motion.div>

            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 text-white/60 text-sm font-medium" style={{ fontFamily: 'Albert Sans, sans-serif', fontWeight: 400 }}>
              Click anywhere or press ESC to close
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// Pre-rendered device mockups (transparent PNGs) — shown contained, never cropped.
const MockupGallery = ({ project }) => {
  const mockups = Array.isArray(project.mockups) ? project.mockups : [];
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (!active) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setActive(null); };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [active]);

  if (mockups.length === 0) return null;

  const devices = mockups.filter((shot) => !shot.wide);
  const wides = mockups.filter((shot) => shot.wide);

  const renderTile = (shot) => (
    <button
      key={shot.src}
      type="button"
      onClick={() => setActive(shot)}
      className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 text-left transition hover:border-orange-300 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900 dark:hover:border-orange-500/50"
      aria-label={`Expand ${project.title} ${shot.label} mockup`}
    >
      <div className="flex flex-1 items-center justify-center p-4 sm:p-5">
        <Image
          src={shot.src}
          alt={`${project.title} — ${shot.label} mockup`}
          width={shot.width}
          height={shot.height}
          className="h-auto max-h-64 w-auto max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
          sizes={shot.wide ? '(max-width: 1024px) 100vw, 800px' : '(max-width: 640px) 50vw, 320px'}
        />
      </div>
      <span className="border-t border-gray-200 px-4 py-2.5 text-xs font-semibold text-gray-600 dark:border-gray-800 dark:text-gray-300" style={{ fontFamily: 'Albert Sans, sans-serif' }}>
        {shot.label}
      </span>
    </button>
  );

  return (
    <>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-3" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>
          Device Mockups
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6" style={{ fontFamily: 'Albert Sans, sans-serif' }}>
          {project.title} on desktop, laptop, tablet and phone.
        </p>
        {devices.length > 0 && (
          <div
            className="grid grid-cols-2 gap-4 sm:[grid-template-columns:var(--mockup-cols)]"
            style={{ '--mockup-cols': devices.map((shot) => `${(shot.width / shot.height).toFixed(3)}fr`).join(' ') }}
          >
            {devices.map((shot) => renderTile(shot))}
          </div>
        )}
        {wides.map((shot) => (
          <div key={shot.src} className="mt-4">{renderTile(shot)}</div>
        ))}
      </motion.div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[9999] flex cursor-pointer items-center justify-center p-4"
            onClick={() => setActive(null)}
          >
            <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" />
            <img
              src={active.src}
              alt={`${project.title} — ${active.label} mockup`}
              className="relative z-10 max-h-[85vh] max-w-[92vw] object-contain"
            />
            <div className="absolute bottom-5 left-1/2 z-20 -translate-x-1/2 text-sm text-white/70" style={{ fontFamily: 'Albert Sans, sans-serif' }}>
              {active.label} · click anywhere or press ESC to close
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// --- SSG ---
export async function getStaticPaths() {
  const paths = projects.map((p) => ({ params: { slug: p.slug } }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const { slug } = params;
  const foundIndex = projects.findIndex((p) => p.slug === slug);
  if (foundIndex === -1) {
    return { notFound: true };
  }
  return {
    props: {
      project: projects[foundIndex],
      currentIndex: foundIndex,
      prevProject: foundIndex > 0 ? { slug: projects[foundIndex - 1].slug, title: projects[foundIndex - 1].title } : null,
      nextProject: foundIndex < projects.length - 1 ? { slug: projects[foundIndex + 1].slug, title: projects[foundIndex + 1].title } : null,
    },
  };
}

export default function ProjectDetail({ project, currentIndex, prevProject: prevProjectNav, nextProject: nextProjectNav }) {
  const router = useRouter();
  const [notFound, setNotFound] = useState(!project);
  const [isScrolling, setIsScrolling] = useState(false);
  const [showScrollButton, setShowScrollButton] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [imageError, setImageError] = useState({});
  const imageContainerRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') {}
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const prevProject = prevProjectNav || (currentIndex > 0 ? projects[currentIndex - 1] : null);
  const nextProject = nextProjectNav || (currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null);

  const handleImageClick = () => {
    if (!imageRef.current || !imageContainerRef.current || isScrolling) return;
    setIsScrolling(true);
    setShowScrollButton(false);
    setScrollProgress(0);
    const container = imageContainerRef.current;
    const imageElement = imageRef.current;
    const imageHeight = imageElement.scrollHeight || imageElement.offsetHeight;
    const containerHeight = container.offsetHeight;
    const maxScroll = imageHeight - containerHeight;
    if (maxScroll <= 0) { setIsScrolling(false); setShowScrollButton(true); return; }
    const startTime = Date.now();
    const duration = Math.max(3000, maxScroll * 3);
    const animateScroll = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeInOutCubic = p => p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      container.scrollTop = easeInOutCubic(progress) * maxScroll;
      setScrollProgress(progress * 100);
      if (progress < 1) {
        requestAnimationFrame(animateScroll);
      } else {
        setIsScrolling(false);
        setTimeout(() => {
          setShowScrollButton(true);
          setTimeout(() => { if (container) container.scrollTop = 0; }, 2000);
        }, 1000);
      }
    };
    requestAnimationFrame(animateScroll);
  };

  const formatDate = (dateString) => {
    if (!dateString || dateString === "In Progress") return "In Progress";
    try {
      const parts = String(dateString).split('-').map(Number);
      const date = parts.length === 3 && parts.every(Boolean)
        ? new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]))
        : new Date(dateString);
      // Deterministic en-GB-style string (avoid server/client toLocaleDateString comma mismatch).
      const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
      return `${weekdays[date.getUTCDay()]}, ${date.getUTCDate()} ${months[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
    } catch { return dateString; }
  };

  const handleImageError = (idx) => setImageError(prev => ({ ...prev, [idx]: true }));

  if (notFound) {
    return (
      <>
        <Head>
          <title>Project Not Found | Celestial Web Solutions</title>
          <meta name="robots" content="noindex, nofollow" />
        </Head>
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center px-4">
          <div className="text-center max-w-md">
            <AlertCircle className="w-16 h-16 text-orange-500 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>Project Not Found</h1>
            <p className="text-gray-600 dark:text-gray-400 mb-8" style={{ fontFamily: 'Albert Sans, sans-serif' }}>The project you're looking for doesn't exist or may have been removed.</p>
            <Link href="/portfolio" className="inline-flex items-center gap-2 px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-full font-semibold transition-colors" style={{ fontFamily: 'Albert Sans, sans-serif' }}>
              <ArrowLeft size={20} /> Back to Portfolio
            </Link>
          </div>
        </div>
        <WhatsAppButton />
      </>
    );
  }

  const currentUrl = `https://www.celestialwebsolutions.net/portfolio/${project.slug}`;

  return (
    <>
      <Head>
        <title>{`${project.title} | Celestial Web Solutions Portfolio`}</title>
        <meta name="description" content={project.description} />
        <meta name="keywords" content={`${project.title}, ${project.category || 'web project'}, web development, portfolio, Celestial Web Solutions, ${project.clientCountry || 'Ghana'}`} />
        <meta name="author" content="Celestial Web Solutions" />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={currentUrl} />
        <meta property="og:title" content={`${project.title} | Celestial Web Solutions`} />
        <meta property="og:description" content={project.description} />
        <meta property="og:image" content={project.image} />
        <meta property="og:site_name" content="Celestial Web Solutions" />
        <meta property="article:published_time" content={project.completionDate !== "In Progress" ? project.completionDate : project.startDate} />
        <meta property="article:author" content="Celestial Web Solutions" />
        {project.category && <meta property="article:section" content={project.category} />}
        {project.tech && project.tech.map((tech, idx) => <meta key={idx} property="article:tag" content={tech} />)}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={currentUrl} />
        <meta name="twitter:title" content={`${project.title} | Celestial Web Solutions`} />
        <meta name="twitter:description" content={project.description} />
        <meta name="twitter:image" content={project.image} />
        <link rel="canonical" href={currentUrl} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org", "@type": "CreativeWork",
            "name": project.title, "description": project.description,
            "image": project.image, "url": currentUrl,
            "datePublished": project.completionDate !== "In Progress" ? project.completionDate : project.startDate,
            "creator": { "@type": "Organization", "name": "Celestial Web Solutions", "url": "https://www.celestialwebsolutions.net" },
            "publisher": { "@type": "Organization", "name": "Celestial Web Solutions", "logo": { "@type": "ImageObject", "url": "https://www.celestialwebsolutions.net/logo.png" } },
            "category": project.category || "Web Development",
            "keywords": project.tech ? project.tech.join(", ") : "",
            ...(project.client && { "client": project.client }),
            ...(project.clientCountry && { "locationCreated": project.clientCountry })
          })
        }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org", "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.celestialwebsolutions.net" },
              { "@type": "ListItem", "position": 2, "name": "Portfolio", "item": "https://www.celestialwebsolutions.net/portfolio" },
              { "@type": "ListItem", "position": 3, "name": project.title, "item": currentUrl }
            ]
          })
        }} />
      </Head>

      <div className="min-h-screen bg-white dark:bg-gray-950">

        {/* ── Fixed Side Navigation Arrows ── */}
        {prevProject && (
          <Link href={`/portfolio/${prevProject.slug}`} className="fixed left-4 top-1/2 -translate-y-1/2 z-50 group hidden lg:flex">
            <div className="flex items-center gap-3">
              <motion.div className="w-12 h-12 rounded-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-md shadow-lg ring-1 ring-gray-200 dark:ring-gray-700 flex items-center justify-center group-hover:bg-orange-500 group-hover:ring-orange-500 transition-all duration-300"
                whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                <ArrowLeft className="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:text-white transition-colors" />
              </motion.div>
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md rounded-lg px-3 py-2 shadow-lg ring-1 ring-gray-200 dark:ring-gray-700 max-w-[150px]">
                <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Previous</p>
                <p className="text-sm text-gray-900 dark:text-white font-semibold truncate" style={{ fontFamily: 'Albert Sans, sans-serif' }}>{prevProject.title}</p>
              </div>
            </div>
          </Link>
        )}

        {nextProject && (
          <Link href={`/portfolio/${nextProject.slug}`} className="fixed right-4 top-1/2 -translate-y-1/2 z-50 group hidden lg:flex">
            <div className="flex items-center gap-3">
              <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md rounded-lg px-3 py-2 shadow-lg ring-1 ring-gray-200 dark:ring-gray-700 max-w-[150px] text-right">
                <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Next</p>
                <p className="text-sm text-gray-900 dark:text-white font-semibold truncate" style={{ fontFamily: 'Albert Sans, sans-serif' }}>{nextProject.title}</p>
              </div>
              <motion.div className="w-12 h-12 rounded-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-md shadow-lg ring-1 ring-gray-200 dark:ring-gray-700 flex items-center justify-center group-hover:bg-orange-500 group-hover:ring-orange-500 transition-all duration-300"
                whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                <ArrowRight className="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:text-white transition-colors" />
              </motion.div>
            </div>
          </Link>
        )}

        {/* ── Hero Section ── */}
        <section className="relative min-h-[70vh] flex items-end overflow-hidden">
          <div className="absolute inset-0 bg-gray-950">
            {project.heroImage ? (
              <div className="absolute inset-y-0 right-0 hidden w-[55%] md:block">
                <Image
                  src={project.heroImage}
                  alt={project.title}
                  fill
                  className="object-contain object-center px-6 pb-10 pt-28 opacity-90"
                  sizes="55vw"
                  priority
                />
              </div>
            ) : (
              <Image
                src={project.desktopImage || project.image}
                alt={project.title}
                fill
                className="object-cover hidden md:block"
                priority
              />
            )}
            {!project.heroImage && (
              <Image
                src={project.mobileImage || project.desktopImage || project.image}
                alt={project.title}
                fill
                className="object-cover md:hidden"
                priority
              />
            )}
            <div className={`absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20 ${project.heroImage ? 'md:bg-gradient-to-r md:from-gray-950 md:via-gray-950/80 md:to-transparent' : ''}`} />
          </div>

          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 pt-32">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <Link href="/portfolio" className="text-white/80 hover:text-white mb-6 inline-flex items-center gap-2 transition font-medium group" style={{ fontFamily: 'Albert Sans, sans-serif' }}>
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                Back to Portfolio
              </Link>

              {project.category && (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} className="mt-4">
                  <span className="inline-block px-4 py-1.5 bg-orange-500/90 backdrop-blur-sm text-white text-xs font-semibold rounded-full mb-6">
                    {project.category}
                  </span>
                  {project.completionDate === "In Progress" && (
                    <span className="inline-flex items-center gap-1.5 ml-2 px-4 py-1.5 bg-yellow-500/90 backdrop-blur-sm text-white text-xs font-semibold rounded-full mb-6">
                      <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M6 2v6l4 4-4 4v6h12v-6l-4-4 4-4V2H6zm10 14.5V20H8v-3.5l4-4 4 4zm-4-5l-4-4V4h8v3.5l-4 4z"/>
                      </svg>
                      In Progress
                    </span>
                  )}
                </motion.div>
              )}

              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight max-w-4xl"
                style={{ fontFamily: "Bricolage Grotesque, sans-serif" }}>
                {project.title}
              </h1>

              <p className="text-lg sm:text-xl text-gray-300 max-w-2xl leading-relaxed mb-8"
                style={{ fontFamily: "Albert Sans, sans-serif" }}>
                {project.description}
              </p>

              <div className="flex flex-wrap gap-4 items-center">
                {project.link && project.link !== "#" && project.siteStatus !== 'inactive' && !project.app && (
                  <GlassButton href={project.link} variant="orange" external>
                    Visit Live Site <ExternalLink className="w-4 h-4" />
                  </GlassButton>
                )}
                {project.siteStatus === 'inactive' && (
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 px-4 py-2.5 text-sm font-semibold text-white">
                    <AlertCircle className="w-4 h-4" />
                    Site offline — preview via screenshots
                  </span>
                )}
                {project.app ? (
                  <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                    <StoreBadge
                      store="play"
                      href={project.app.playStoreUrl}
                      comingSoon={!project.app.playStoreUrl}
                      onDark
                    />
                    <StoreBadge
                      store="apple"
                      href={project.app.appStoreUrl}
                      comingSoon={!project.app.appStoreUrl}
                      onDark
                    />
                  </div>
                ) : null}
                <GlassButton href="/request-a-service" variant="light">
                  Start Similar Project <ArrowRight className="w-4 h-4" />
                </GlassButton>
              </div>
              {project.siteStatus === 'inactive' && project.siteNote && (
                <p className="mt-4 max-w-2xl text-sm text-white/75" style={{ fontFamily: 'Albert Sans, sans-serif' }}>
                  {project.siteNote}
                </p>
              )}
            </motion.div>
          </div>
        </section>

        {/* ── Project Stats Bar ── */}
        <section className="bg-gray-50 dark:bg-gray-900 border-y border-gray-200 dark:border-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">

              {/* CLIENT */}
              {project.client && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center flex-shrink-0">
                    <User className="w-5 h-5 text-orange-600" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide font-medium">Client</p>
                    <p className="text-gray-900 dark:text-white font-semibold truncate" style={{ fontFamily: 'Albert Sans, sans-serif' }}>{project.client}</p>
                  </div>
                </motion.div>
              )}

              {/* LOCATION */}
              {project.clientCountry && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-orange-600" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide font-medium">Location</p>
                    <p className="text-gray-900 dark:text-white font-semibold truncate" style={{ fontFamily: 'Albert Sans, sans-serif' }}>{project.clientCountry}</p>
                  </div>
                </motion.div>
              )}

              {/* DURATION */}
              {project.duration && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-orange-600" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide font-medium">Duration</p>
                    <p className="text-gray-900 dark:text-white font-semibold truncate" style={{ fontFamily: 'Albert Sans, sans-serif' }}>{project.duration}</p>
                  </div>
                </motion.div>
              )}

              {/* COMPLETED */}
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center flex-shrink-0">
                  <Calendar className="w-5 h-5 text-orange-600" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wide font-medium">Completed</p>
                  <p className="text-gray-900 dark:text-white font-semibold truncate" style={{ fontFamily: 'Albert Sans, sans-serif' }}>
                    {project.completionDate === "In Progress" ? (
                      <span className="inline-flex items-center gap-1">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M6 2v6l4 4-4 4v6h12v-6l-4-4 4-4V2H6zm10 14.5V20H8v-3.5l4-4 4 4zm-4-5l-4-4V4h8v3.5l-4 4z"/>
                        </svg>
                        In Progress
                      </span>
                    ) : formatDate(project.completionDate || project.date)}
                  </p>
                </div>
              </motion.div>

            </div>
          </div>
        </section>

        {/* ── Main Content ── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">

            {/* Left Column */}
            <div className="lg:col-span-2 space-y-16">

              {/* Device Mockup Section — primary picture layout */}
              <DeviceMockup project={project} />

              <MockupGallery project={project} />

              {/* Project Showcase Image — skip when framed mobile store gallery already covers visuals */}
              {project.image && !(Array.isArray(project.mobileScreenshots) && project.mobileScreenshots.length > 0) && !(project.mockups?.length > 0) && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-6" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>
                    Project Snapshot
                  </h2>
                  <div className="rounded-2xl overflow-hidden shadow-2xl ring-1 ring-gray-200 dark:ring-gray-800">
                    <Image src={project.image} alt={project.title} width={1000} height={600} className="w-full h-auto object-cover" priority />
                  </div>
                </motion.div>
              )}

              {/* Technology Stack — main column for clearer arrangement */}
              {(project.techLogos?.length > 0 || project.tech?.length > 0) && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.12 }}>
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-3" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>
                    Technology Stack
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-6" style={{ fontFamily: 'Albert Sans, sans-serif' }}>
                    Tools and frameworks used to design, build, and ship this project.
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {(project.techLogos?.length > 0 ? project.techLogos : project.tech.map((t) => ({ name: t, logo: null }))).map((tech, idx) => (
                      <div
                        key={`${tech.name}-${idx}`}
                        className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 dark:border-gray-800 dark:bg-gray-900"
                      >
                        <div className="relative h-8 w-8 flex-shrink-0">
                          {tech.logo && !imageError[`main-tech-${idx}`] ? (
                            <Image
                              src={tech.logo}
                              alt={tech.name}
                              width={32}
                              height={32}
                              className="h-8 w-8 object-contain"
                              onError={() => handleImageError(`main-tech-${idx}`)}
                            />
                          ) : (
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500 text-sm font-bold text-white">
                              {tech.name.charAt(0)}
                            </div>
                          )}
                        </div>
                        <span className="text-sm font-semibold text-gray-800 dark:text-gray-200" style={{ fontFamily: 'Albert Sans, sans-serif' }}>
                          {tech.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Development Process — per project when provided */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15 }}>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-3" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>
                  Development Process
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-8" style={{ fontFamily: 'Albert Sans, sans-serif' }}>
                  How we took this project from brief to launch.
                </p>
                <div className="space-y-4">
                  {(project.process?.length
                    ? project.process
                    : [
                        { title: "Planning & Research", desc: "Understanding client requirements and market analysis", icon: 'Target' },
                        { title: "Design & Prototyping", desc: "Creating wireframes and visual designs", icon: 'Layers' },
                        { title: "Development", desc: "Building the application with modern technologies", icon: 'Code2' },
                        { title: "Testing & Deployment", desc: "Quality assurance and production deployment", icon: 'Rocket' },
                      ]
                  ).map((phase, i) => {
                    const icons = [Target, Layers, Code2, Rocket];
                    const Icon = icons[i % icons.length];
                    return (
                      <motion.div
                        key={phase.title}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                        className="flex items-start gap-4 rounded-xl border border-gray-100 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-900"
                      >
                        <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 shadow-lg shadow-orange-500/20">
                          <span className="text-sm font-bold text-white">{String(i + 1).padStart(2, '0')}</span>
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-gray-900 dark:text-white" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>
                            {phase.title}
                          </h4>
                          <p className="mt-1 text-gray-600 dark:text-gray-400" style={{ fontFamily: 'Albert Sans, sans-serif' }}>
                            {phase.desc}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>

              {/* Mobile App Section */}
              <ProjectAppSection project={project} />

              {/* YouTube Project Walkthrough */}
              <ProjectVideo project={project} />

              {/* Full Page Screenshot — skip for mobile screenshot galleries (use DeviceMockup phones instead) */}
              {project.screenshot && !(Array.isArray(project.mobileScreenshots) && project.mobileScreenshots.length > 0) && !imageError['screenshot'] && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
                  <h2 className={`text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white ${project.screenshotLabel ? 'mb-2' : 'mb-6'}`} style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>
                    Full Page Preview
                  </h2>
                  {project.screenshotLabel && (
                    <p className="mb-6 text-gray-600 dark:text-gray-400" style={{ fontFamily: 'Albert Sans, sans-serif' }}>{project.screenshotLabel}</p>
                  )}
                  <div className="relative group mx-auto" style={project.screenshotMaxWidth ? { maxWidth: project.screenshotMaxWidth } : undefined}>
                    <motion.div className="cursor-pointer relative overflow-hidden rounded-2xl ring-1 ring-gray-200 dark:ring-gray-800 shadow-xl"
                      onClick={handleImageClick} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                      <div ref={imageContainerRef} className="relative h-[500px] overflow-hidden bg-gray-100 dark:bg-gray-900">
                        <div ref={imageRef} className="relative w-full">
                          <img src={project.screenshot} alt={`${project.title} - Full Page Screenshot`}
                            className="w-full h-auto object-contain object-top" loading="eager"
                            onError={() => handleImageError('screenshot')} />
                        </div>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-start justify-center pt-8 pointer-events-none">
                        <div className="text-white text-center">
                          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }} className="text-3xl mb-1">↓</motion.div>
                          <p className="text-xs font-medium bg-black/60 px-3 py-1 rounded-full backdrop-blur-sm">Click to scroll</p>
                        </div>
                      </div>
                      <AnimatePresence>
                        {isScrolling && (
                          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute bottom-4 right-4 pointer-events-none">
                            <div className="relative w-14 h-14">
                              <svg className="w-14 h-14 transform -rotate-90">
                                <circle cx="28" cy="28" r="24" stroke="currentColor" strokeWidth="4" fill="none" className="text-gray-700/50" />
                                <circle cx="28" cy="28" r="24" stroke="currentColor" strokeWidth="4" fill="none"
                                  strokeDasharray={`${2 * Math.PI * 24}`}
                                  strokeDashoffset={`${2 * Math.PI * 24 * (1 - scrollProgress / 100)}`}
                                  className="text-orange-500 transition-all duration-100" strokeLinecap="round" />
                              </svg>
                              <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-xs font-bold text-orange-500 drop-shadow-lg">{Math.round(scrollProgress)}%</span>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                    <AnimatePresence>
                      {showScrollButton && !isScrolling && (
                        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
                          className="absolute top-3 right-3 bg-orange-500 text-white px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg flex items-center gap-1.5">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                          Click to scroll
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              )}

              {/* Key Features */}
              {project.features && project.features.length > 0 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-8" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>
                    Key Features
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {project.features.map((feature, i) => (
                      <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: 0.4 + i * 0.05 }}
                        className="flex items-start gap-3 p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800">
                        <CheckCircle2 className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700 dark:text-gray-200" style={{ fontFamily: 'Albert Sans, sans-serif' }}>{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-32 space-y-8">

                {/* Project Info Card */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.5 }}
                  className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-6 text-white shadow-xl shadow-orange-500/20">
                  <h3 className="text-xl font-bold mb-4" style={{ fontFamily: "Bricolage Grotesque, sans-serif" }}>Project Info</h3>
                  <div className="space-y-4">
                    {project.client && (
                      <div>
                        <p className="text-orange-200 text-xs uppercase tracking-wide font-medium">Client</p>
                        <p className="font-semibold" style={{ fontFamily: 'Albert Sans, sans-serif' }}>{project.client}</p>
                      </div>
                    )}
                    {project.clientCountry && (
                      <div>
                        <p className="text-orange-200 text-xs uppercase tracking-wide font-medium">Location</p>
                        <p className="font-semibold" style={{ fontFamily: 'Albert Sans, sans-serif' }}>{project.clientCountry}</p>
                      </div>
                    )}
                    {project.duration && (
                      <div>
                        <p className="text-orange-200 text-xs uppercase tracking-wide font-medium">Duration</p>
                        <p className="font-semibold" style={{ fontFamily: 'Albert Sans, sans-serif' }}>{project.duration}</p>
                      </div>
                    )}
                    <div>
                      <p className="text-orange-200 text-xs uppercase tracking-wide font-medium">Completed</p>
                      <p className="font-semibold" style={{ fontFamily: 'Albert Sans, sans-serif' }}>
                        {project.completionDate === "In Progress" ? (
                          <span className="inline-flex items-center gap-1">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M6 2v6l4 4-4 4v6h12v-6l-4-4 4-4V2H6zm10 14.5V20H8v-3.5l4-4 4 4zm-4-5l-4-4V4h8v3.5l-4 4z"/>
                            </svg>
                            In Progress
                          </span>
                        ) : formatDate(project.completionDate || project.date)}
                      </p>
                    </div>
                    {project.siteStatus === 'inactive' && (
                      <div>
                        <p className="text-orange-200 text-xs uppercase tracking-wide font-medium">Live site</p>
                        <p className="font-semibold" style={{ fontFamily: 'Albert Sans, sans-serif' }}>Currently offline</p>
                      </div>
                    )}
                  </div>
                  {project.app ? (
                    <div className="mt-6 space-y-2">
                      {project.link && project.link !== "#" && project.siteStatus !== 'inactive' ? (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-between gap-2 px-4 py-3 bg-white text-orange-600 rounded-xl font-semibold hover:bg-orange-50 transition-colors"
                          style={{ fontFamily: 'Albert Sans, sans-serif' }}
                        >
                          <span>Website</span>
                          <ExternalLink className="w-4 h-4 flex-shrink-0" />
                        </a>
                      ) : null}
                      {project.app.playStoreUrl ? (
                        <a
                          href={project.app.playStoreUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-between gap-2 px-4 py-3 bg-white/15 ring-1 ring-white/30 text-white rounded-xl font-semibold hover:bg-white/25 transition-colors"
                          style={{ fontFamily: 'Albert Sans, sans-serif' }}
                        >
                          <span>Android</span>
                          <ExternalLink className="w-4 h-4 flex-shrink-0" />
                        </a>
                      ) : (
                        <div
                          className="w-full inline-flex items-center justify-between gap-2 px-4 py-3 bg-white/10 ring-1 ring-white/20 text-white/80 rounded-xl font-semibold"
                          style={{ fontFamily: 'Albert Sans, sans-serif' }}
                          aria-disabled="true"
                        >
                          <span>Android</span>
                          <span className="text-[10px] uppercase tracking-wide text-white/70">Coming soon</span>
                        </div>
                      )}
                      {project.app.appStoreUrl ? (
                        <a
                          href={project.app.appStoreUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full inline-flex items-center justify-between gap-2 px-4 py-3 bg-white/15 ring-1 ring-white/30 text-white rounded-xl font-semibold hover:bg-white/25 transition-colors"
                          style={{ fontFamily: 'Albert Sans, sans-serif' }}
                        >
                          <span>App Store</span>
                          <ExternalLink className="w-4 h-4 flex-shrink-0" />
                        </a>
                      ) : (
                        <div
                          className="w-full inline-flex items-center justify-between gap-2 px-4 py-3 bg-white/10 ring-1 ring-white/20 text-white/80 rounded-xl font-semibold"
                          style={{ fontFamily: 'Albert Sans, sans-serif' }}
                          aria-disabled="true"
                        >
                          <span>App Store</span>
                          <span className="text-[10px] uppercase tracking-wide text-white/70">Coming soon</span>
                        </div>
                      )}
                    </div>
                  ) : project.link && project.link !== "#" && project.siteStatus !== 'inactive' ? (
                    <a href={project.link} target="_blank" rel="noopener noreferrer"
                      className="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-3 bg-white text-orange-600 rounded-xl font-semibold hover:bg-orange-50 transition-colors"
                      style={{ fontFamily: 'Albert Sans, sans-serif' }}>
                      Visit Website <ExternalLink className="w-4 h-4" />
                    </a>
                  ) : project.siteStatus === 'inactive' ? (
                    <div className="mt-6 w-full rounded-xl border border-white/30 bg-white/10 px-4 py-3 text-center text-sm font-semibold text-white/95"
                      style={{ fontFamily: 'Albert Sans, sans-serif' }}>
                      {project.siteNote || 'Domain expired — see screenshots on this page'}
                    </div>
                  ) : null}
                </motion.div>

                {/* Need Help Card */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.6 }}
                  className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center flex-shrink-0">
                      <Star className="w-5 h-5 text-orange-600" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>
                      Need Something Similar?
                    </h3>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4" style={{ fontFamily: 'Albert Sans, sans-serif' }}>
                    Let's discuss your project and bring your vision to life.
                  </p>
                  <GlassButton href="/request-a-service" variant="orange" className="w-full">
                    Get in Touch <ArrowRight className="w-4 h-4" />
                  </GlassButton>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Related Projects ── */}
        {(() => {
          const relatedProjects = projects
            .filter(p => p.slug !== project.slug)
            .sort((a, b) => {
              const aMatch = a.category?.toLowerCase() === project.category?.toLowerCase() ? 1 : 0;
              const bMatch = b.category?.toLowerCase() === project.category?.toLowerCase() ? 1 : 0;
              return bMatch - aMatch;
            })
            .slice(0, 2);
          if (relatedProjects.length === 0) return null;
          return (
            <section className="bg-gray-50 dark:bg-gray-900 py-16 lg:py-24">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="text-center mb-12">
                  <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>Related Projects</h2>
                  <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto" style={{ fontFamily: 'Albert Sans, sans-serif' }}>Explore more of our work in similar categories</p>
                </motion.div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {relatedProjects.map((relatedProject, index) => (
                    <motion.div key={relatedProject.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: index * 0.1 }} viewport={{ once: true }}>
                      <Link href={`/portfolio/${relatedProject.slug}`} className="group block">
                        <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-gray-800 shadow-lg ring-1 ring-gray-200 dark:ring-gray-700 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                          <div className="relative h-56 overflow-hidden">
                            <Image src={relatedProject.image} alt={relatedProject.title} fill
                              className="object-cover transition-transform duration-500 group-hover:scale-105" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            {relatedProject.category && (
                              <span className="absolute top-4 left-4 px-3 py-1 bg-orange-500/90 backdrop-blur-sm text-white text-xs font-semibold rounded-full">
                                {relatedProject.category}
                              </span>
                            )}
                            {relatedProject.completionDate === "In Progress" && (
                              <span className="absolute top-4 right-4 inline-flex items-center gap-1 px-3 py-1 bg-yellow-500/90 backdrop-blur-sm text-white text-xs font-semibold rounded-full">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
                                  <path d="M6 2v6l4 4-4 4v6h12v-6l-4-4 4-4V2H6zm10 14.5V20H8v-3.5l4-4 4 4zm-4-5l-4-4V4h8v3.5l-4 4z"/>
                                </svg>
                                In Progress
                              </span>
                            )}
                            {relatedProject.siteStatus === 'inactive' && relatedProject.completionDate !== "In Progress" && (
                              <span className="absolute top-4 right-4 inline-flex items-center gap-1 px-3 py-1 bg-gray-900/85 backdrop-blur-sm text-white text-xs font-semibold rounded-full">
                                Site Offline
                              </span>
                            )}
                          </div>
                          <div className="p-6">
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-orange-500 transition-colors" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>
                              {relatedProject.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2 mb-4" style={{ fontFamily: 'Albert Sans, sans-serif' }}>
                              {relatedProject.description}
                            </p>
                            <div className="flex items-center text-orange-500 font-semibold text-sm">
                              View Project <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                            </div>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>
          );
        })()}

        {/* ── Full Width CTA ── */}
        <section className="relative py-24 overflow-hidden bg-gray-950">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-600 via-orange-500 to-red-500" />
            <div
              className="absolute inset-0 opacity-[0.12]"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)',
                backgroundSize: '44px 44px',
              }}
            />
            <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-black/20 blur-3xl" />
          </div>
          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6" style={{ fontFamily: 'Bricolage Grotesque, sans-serif' }}>
                Ready to Start Your Project?
              </h2>
              <p className="text-lg sm:text-xl text-orange-100 mb-10 max-w-2xl mx-auto" style={{ fontFamily: 'Albert Sans, sans-serif' }}>
                Let's bring your vision to life with cutting-edge technology and creative solutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <GlassButton href="/contact" variant="light">Start Your Project <ArrowRight className="w-4 h-4" /></GlassButton>
                <GlassButton href="/portfolio" variant="outline">View More Projects</GlassButton>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Mobile Bottom Navigation ── */}
        {(prevProject || nextProject) && (
          <section className="lg:hidden border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950">
            <div className="grid grid-cols-2 divide-x divide-gray-200 dark:divide-gray-800">
              {prevProject ? (
                <Link href={`/portfolio/${prevProject.slug}`} className="flex items-center gap-3 p-4 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors">
                  <ArrowLeft className="w-5 h-5 text-orange-500 flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-gray-500 dark:text-gray-400">Previous</p>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white truncate" style={{ fontFamily: 'Albert Sans, sans-serif' }}>{prevProject.title}</p>
                  </div>
                </Link>
              ) : <div className="p-4" />}
              {nextProject ? (
                <Link href={`/portfolio/${nextProject.slug}`} className="flex items-center justify-end gap-3 p-4 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors text-right">
                  <div className="min-w-0">
                    <p className="text-xs text-gray-500 dark:text-gray-400">Next</p>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white truncate" style={{ fontFamily: 'Albert Sans, sans-serif' }}>{nextProject.title}</p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-orange-500 flex-shrink-0" />
                </Link>
              ) : <div className="p-4" />}
            </div>
          </section>
        )}

        <WhatsAppButton />
      </div>
    </>
  );
}