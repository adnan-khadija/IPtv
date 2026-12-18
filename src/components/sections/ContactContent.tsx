"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import type { SVGProps } from "react";

const WHATSAPP_NUMBER = "212699105831";

const WhatsAppIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const InstagramIcon = (props: SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

export default function ContactContent() {
  const pathname = usePathname() || "";
  const isFrench = pathname.startsWith("/fr");

  const copy = isFrench
    ? {
      badge: "Support disponible 24h/24 et 7j/7",
      titlePrefix: "Contactez-nous sur ",
      subtitle:
        "Notre équipe répond en moins de 2 minutes. Posez vos questions, commandez ou obtenez de l'aide directement sur WhatsApp.",
      supportTitle: "TV Suisse Support",
      waPrefill: "Bonjour, j'ai une question concernant vos offres IPTV.",
      waBtn: "Nous contacter sur WhatsApp",
      igTitle: "TV Suisse Instagram",
      igBtn: "Suivez-nous sur Instagram",
      stats: [
        { value: "< 2 Min", label: "Temps de réponse" },
        { value: "24/7", label: "Disponibilité" },
        { value: "100%", label: "Satisfaction" },
      ],
    }
    : {
      badge: "Support rund um die Uhr (24/7)",
      titlePrefix: "Kontaktieren Sie uns auf ",
      subtitle:
        "Unser Team antwortet in unter 2 Minuten. Stellen Sie Fragen, bestellen Sie oder erhalten Sie Hilfe direkt über WhatsApp.",
      supportTitle: "TV Suisse Support",
      waPrefill: "Hallo, ich habe eine Frage zu Ihren IPTV-Angeboten.",
      waBtn: "Uns auf WhatsApp kontaktieren",
      igTitle: "TV Suisse Instagram",
      igBtn: "Folge uns auf Instagram",
      stats: [
        { value: "< 2 Min", label: "Antwortzeit" },
        { value: "24/7", label: "Verfügbarkeit" },
        { value: "100%", label: "Zufriedenheit" },
      ],
    };

  return (
    <div className="min-h-screen flex items-center justify-center pt-24 pb-20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 70% 60% at 50% 30%, rgba(37,211,102,0.08) 0%, transparent 70%)" }} />
      <div className="absolute inset-0 hero-grid opacity-20" />

      <div className="relative z-10 max-w-xl mx-auto px-4 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#25D366]/30 bg-[#25D366]/10 text-sm font-semibold text-[#25D366] uppercase tracking-widest mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
          {copy.badge}
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl sm:text-5xl font-black text-white mb-4 leading-tight"
        >
          {copy.titlePrefix}
          <span style={{ color: "#25D366" }}>WhatsApp</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg text-gray-400 mb-10 max-w-sm mx-auto"
        >
          {copy.subtitle}
        </motion.p>

        {/* WhatsApp Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-[#141414] border border-[#25D366]/20 rounded-2xl p-8 mb-8 shadow-[0_0_40px_rgba(37,211,102,0.08)]"
        >
          <div className="w-20 h-20 rounded-full bg-[#25D366]/15 flex items-center justify-center mx-auto mb-6">
            <WhatsAppIcon className="w-10 h-10 text-[#25D366]" />
          </div>

          <p className="text-white font-bold text-xl mb-1">{copy.supportTitle}</p>
          <p className="text-gray-500 text-sm mb-6">+{WHATSAPP_NUMBER.replace(/(\d{3})(\d{2})(\d{2})(\d{2})(\d{3})(\d{3})/, "$1 $2 $3 $4 $5 $6")}</p>

          <a
            id={isFrench ? "whatsapp-contact-btn-fr" : "whatsapp-contact-btn-de"}
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(copy.waPrefill)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-full py-4 px-6 rounded-xl font-bold text-lg text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(37,211,102,0.35)]"
            style={{ background: "linear-gradient(135deg, #25D366 0%, #128C7E 100%)" }}
          >
            <WhatsAppIcon className="w-6 h-6" />
            {copy.waBtn}
          </a>
        </motion.div>

        {/* Instagram Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-[#141414] border border-[#E1306C]/20 rounded-2xl p-8 mb-8 shadow-[0_0_40px_rgba(225,48,108,0.08)]"
        >
          <div className="w-20 h-20 rounded-full bg-[#E1306C]/15 flex items-center justify-center mx-auto mb-6">
            <InstagramIcon className="w-10 h-10 text-[#E1306C]" />
          </div>

          <p className="text-white font-bold text-xl mb-1">{copy.igTitle}</p>
          <p className="text-gray-500 text-sm mb-6">@streamvault911</p>

          <a
            id="instagram-contact-btn"
            href="https://www.instagram.com/tvsuisse911/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-full py-4 px-6 rounded-xl font-bold text-lg text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(225,48,108,0.35)]"
            style={{ background: "linear-gradient(135deg, #E1306C 0%, #833AB4 100%)" }}
          >
            <InstagramIcon className="w-6 h-6" />
            {copy.igBtn}
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="grid grid-cols-3 gap-4 text-center"
        >
          {copy.stats.map((stat) => (
            <div key={stat.label} className="bg-white/5 rounded-xl p-4 border border-white/5">
              <p className="text-[#25D366] font-black text-xl">{stat.value}</p>
              <p className="text-gray-500 text-xs mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
