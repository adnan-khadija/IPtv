"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight, Home, Tv, HelpCircle, MessageCircle, BookOpen, Globe } from "lucide-react";
import { contentDe } from "@/lib/content/de";
import { contentFr } from "@/lib/content/fr";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname() || "";
  const isFrench = pathname.startsWith("/fr");
  const t = isFrench ? contentFr.nav : contentDe.nav;

  const navLinks = [
    { href: isFrench ? "/fr/" : "/", label: t.home, icon: Home },
    { href: isFrench ? "/fr/channels/" : "/channels/", label: t.channels, icon: Tv },
    { href: isFrench ? "/fr/blog/" : "/blog/", label: "Blog", icon: BookOpen },
    { href: isFrench ? "/fr/#faq" : "/#faq", label: t.faq, icon: HelpCircle },
    { href: isFrench ? "/fr/contact/" : "/contact/", label: t.contact, icon: MessageCircle },
  ];

  // Specific article cross-language mapping
  const articleMap: Record<string, { de: string; fr: string }> = {
    "iptv-suisse-guide-complet": { de: "/blog/iptv-schweiz-komplett-anleitung/", fr: "/fr/blog/iptv-suisse-guide-complet/" },
    "iptv-schweiz-komplett-anleitung": { de: "/blog/iptv-schweiz-komplett-anleitung/", fr: "/fr/blog/iptv-suisse-guide-complet/" },
    "meilleur-iptv-suisse-2026": { de: "/blog/bestes-iptv-schweiz-2026/", fr: "/fr/blog/meilleur-iptv-suisse-2026/" },
    "bestes-iptv-schweiz-2026": { de: "/blog/bestes-iptv-schweiz-2026/", fr: "/fr/blog/meilleur-iptv-suisse-2026/" },
    "installer-iptv-smart-tv": { de: "/blog/iptv-smart-tv-einrichten/", fr: "/fr/blog/installer-iptv-smart-tv/" },
    "iptv-smart-tv-einrichten": { de: "/blog/iptv-smart-tv-einrichten/", fr: "/fr/blog/installer-iptv-smart-tv/" },
  };

  const currentSlug = pathname.split("/").filter(Boolean).pop() || "";
  const mapped = articleMap[currentSlug];

  const normalizedDe = pathname.replace(/^\/fr(\/|$)/, "/") || "/";
  const deTarget = mapped ? mapped.de : (normalizedDe.endsWith("/") ? normalizedDe : `${normalizedDe}/`);
  const rawFr = pathname.startsWith("/fr") ? pathname : `/fr${pathname === "/" ? "/" : pathname}`;
  const frTarget = mapped ? mapped.fr : (rawFr.endsWith("/") ? rawFr : `${rawFr}/`);

  return (
    <>
      {/* Promo Banner */}
      <div className="bg-[var(--color-accent)] text-white text-center py-2 text-sm font-bold tracking-wide">
        {t.promoBanner}
      </div>

      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative z-50 bg-transparent"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link href={isFrench ? "/fr/" : "/"} className="flex items-center gap-2 group">
              <svg className="w-8 h-8 text-[var(--color-accent)] fill-[var(--color-accent)]/10 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="5" width="20" height="14" rx="2.5" stroke="currentColor" strokeWidth="2" />
                <path d="M17 2H7L12 5L17 2Z" fill="currentColor"/>
                <polygon points="10 9 15 12 10 15 10 9" fill="currentColor" stroke="currentColor" strokeWidth="1"/>
              </svg>
              <span className="text-2xl font-black font-title tracking-tight text-[var(--color-accent)] uppercase">
                TV Suisse
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-sm font-medium text-gray-300 hover:text-white transition-all duration-200 flex items-center gap-1.5"
                  >
                    <Icon size={14} className="text-[var(--color-accent)]" />
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right CTA + Language Switcher */}
            <div className="hidden md:flex items-center gap-4">
              <div className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-full px-2.5 py-1 text-xs font-semibold">
                <Globe size={13} className="text-gray-400" />
                <Link
                  href={deTarget}
                  className={`px-1.5 py-0.5 rounded ${!isFrench ? "text-white bg-[var(--color-accent)]" : "text-gray-400 hover:text-white"}`}
                >
                  DE
                </Link>
                <span className="text-gray-600">|</span>
                <Link
                  href={frTarget}
                  className={`px-1.5 py-0.5 rounded ${isFrench ? "text-white bg-[var(--color-accent)]" : "text-gray-400 hover:text-white"}`}
                >
                  FR
                </Link>
              </div>

              <Link
                href={isFrench ? "/fr/#pricing" : "/#pricing"}
                className="flex items-center gap-1.5 px-6 py-2 text-sm font-bold text-white rounded bg-[var(--color-accent)] hover:bg-[#b20710] shadow-lg glow-red-hover transition-all duration-200"
              >
                {t.getStarted} <ChevronRight size={14} />
              </Link>
            </div>

            {/* Mobile buttons */}
            <div className="flex md:hidden items-center gap-2">
              <div className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-full px-2 py-0.5 text-xs font-semibold">
                <Link
                  href={deTarget}
                  className={`px-1.5 py-0.5 rounded ${!isFrench ? "text-white bg-[var(--color-accent)]" : "text-gray-400"}`}
                >
                  DE
                </Link>
                <span className="text-gray-600">|</span>
                <Link
                  href={frTarget}
                  className={`px-1.5 py-0.5 rounded ${isFrench ? "text-white bg-[var(--color-accent)]" : "text-gray-400"}`}
                >
                  FR
                </Link>
              </div>

              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="p-2 rounded text-gray-300 hover:bg-white/5 transition-all"
                aria-label="Menu"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-x-0 top-full z-40 bg-[#0a0a0a]/98 backdrop-blur-xl border-b border-white/10 md:hidden"
            >
              <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="px-4 py-3 text-sm font-medium text-gray-300 hover:text-white rounded-lg hover:bg-white/5 transition-all flex items-center gap-2.5"
                    >
                      <Icon size={16} className="text-[var(--color-accent)]" />
                      {link.label}
                    </Link>
                  );
                })}
                <div className="mt-3 pt-3 border-t border-white/10 flex flex-col gap-2">
                  <Link
                    href={isFrench ? "/fr/#pricing" : "/#pricing"}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-1.5 px-5 py-3 text-sm font-bold text-white rounded bg-[var(--color-accent)]"
                  >
                    {t.getStarted} <ChevronRight size={14} />
                  </Link>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
