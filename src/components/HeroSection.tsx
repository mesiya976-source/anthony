import { ArrowRight, MessageCircle } from 'lucide-react';
import { HERO_IMAGE_PATH } from '../data/loftData';
import { UI_COPY } from '../data/translations';
import { Language, OWNER_WHATSAPP_DISPLAY, OWNER_WHATSAPP_URL, SiteContent } from '../types/loft';

interface HeroSectionProps {
  lang: Language;
  content: SiteContent;
}

export function HeroSection({ lang, content }: HeroSectionProps) {
  const t = UI_COPY[lang];

  const heroTitle = lang === 'en' ? content.heroTitleEn : content.heroTitleTa;
  const heroSubtitle = lang === 'en' ? content.heroSubtitleEn : content.heroSubtitleTa;
  const heroTagline = lang === 'en' ? content.heroTaglineEn : content.heroTaglineTa;
  const locationText = lang === 'en' ? content.locationEn : content.locationTa;
  const announcement = lang === 'en' ? content.announcementEn : content.announcementTa;

  return (
    <section id="home" className="relative bg-[#060D1E] overflow-hidden">
      {/* Optional single slim announcement strip */}
      {announcement ? (
        <div className="bg-[#102454] border-b border-[#D4AF37]/20 py-2 px-4 text-center">
          <p className="text-xs sm:text-sm text-[#F3D37A] font-medium max-w-4xl mx-auto">
            {announcement}
          </p>
        </div>
      ) : null}

      {/* Cinematic 16:9 Hero Container */}
      <div className="relative min-h-[540px] lg:min-h-[640px] flex items-center">
        <img
          src={HERO_IMAGE_PATH}
          alt="Blue-bar, dark checker, and charcoal slate racing homing pigeons with iridescent green and violet neck feathers at Aash Loft Pesalai, Mannar"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Measured contrast scrim */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#060D1E]/95 via-[#060D1E]/75 to-[#060D1E]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060D1E] via-transparent to-[#060D1E]/30" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-2xl space-y-6">
            <p className="text-xs sm:text-sm font-semibold tracking-widest text-[#D4AF37]">
              {locationText} · {content.ownerName}
            </p>

            <h1
              style={{ textWrap: 'balance' }}
              className="font-display text-3xl sm:text-5xl lg:text-[3.5rem] font-bold text-white leading-[1.12] tracking-tight"
            >
              {heroTitle}
            </h1>

            <p className="text-lg sm:text-2xl font-medium text-[#F3D37A] leading-snug">
              {heroSubtitle}
            </p>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl">
              {heroTagline}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#available"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#D4AF37] text-[#060D1E] font-semibold text-sm rounded-lg hover:bg-[#F3D37A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>{t.hero.exploreCta}</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href={OWNER_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#0D1A38]/90 text-white border border-[#D4AF37]/50 font-semibold text-sm rounded-lg hover:bg-[#102454] hover:border-[#F3D37A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <MessageCircle className="w-4 h-4 text-[#D4AF37]" />
                <span>{t.hero.whatsappCta}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column summary strip directly below hero */}
      <div className="border-t border-b border-[#D4AF37]/20 bg-[#0A142E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-1">
            <p className="text-xs text-slate-400">{t.hero.stripLocationLabel}</p>
            <p className="text-sm sm:text-base font-semibold text-white">{locationText}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-slate-400">{t.hero.stripBloodlinesLabel}</p>
            <p className="text-sm sm:text-base font-semibold text-white">
              {t.hero.stripBloodlinesValue}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-slate-400">{t.hero.stripOwnerLabel}</p>
            <p className="text-sm sm:text-base font-semibold text-[#F3D37A]">{content.ownerName}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-slate-400">{t.hero.stripPhoneLabel}</p>
            <div className="flex flex-wrap items-center gap-2 text-sm sm:text-base font-semibold tabular-nums">
              <a
                href={`tel:+94${content.phone.replace(/^0/, '')}`}
                className="text-white hover:text-[#F3D37A] transition-colors"
              >
                {content.phone}
              </a>
              <span className="text-slate-500" aria-hidden="true">·</span>
              <a
                href={OWNER_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F3D37A] hover:underline"
              >
                {OWNER_WHATSAPP_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
