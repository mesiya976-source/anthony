import { useState } from 'react';
import { Check, Copy, MapPin, MessageCircle, Phone, User } from 'lucide-react';
import { UI_COPY } from '../data/translations';
import {
  Language,
  OWNER_WHATSAPP_DISPLAY,
  OWNER_WHATSAPP_URL,
  PigeonListing,
  SiteContent,
  buildWhatsAppUrl,
  formatLkr,
} from '../types/loft';

interface ContactSectionProps {
  lang: Language;
  content: SiteContent;
  pigeons: PigeonListing[];
}

export function ContactSection({ lang, content, pigeons }: ContactSectionProps) {
  const [visitorName, setVisitorName] = useState('');
  const [visitorPhone, setVisitorPhone] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('general');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const t = UI_COPY[lang];
  const locationText = lang === 'en' ? content.locationEn : content.locationTa;

  const composeInquiryText = () => {
    const chosenPigeon = pigeons.find((p) => p.id === selectedTopic);
    const topicLabel = chosenPigeon
      ? `${lang === 'en' ? chosenPigeon.nameEn : chosenPigeon.nameTa} (${formatLkr(chosenPigeon.priceLkr)})`
      : t.contact.generalInquiryOption;

    if (lang === 'ta') {
      return [
        `வணக்கம் ${content.ownerName} (ஆஷ் லாஃப்ட் பேசாலை, மன்னார்),`,
        visitorName ? `பெயர்: ${visitorName}` : '',
        visitorPhone ? `தொலைபேசி: ${visitorPhone}` : '',
        `விபரம்: ${topicLabel}`,
        message ? `செய்தி: ${message}` : '',
      ]
        .filter(Boolean)
        .join('\n');
    }

    return [
      `Hello ${content.ownerName} (AASH LOFT PESALAI, MANNAR),`,
      visitorName ? `Name: ${visitorName}` : '',
      visitorPhone ? `Phone: ${visitorPhone}` : '',
      `Regarding: ${topicLabel}`,
      message ? `Message: ${message}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(composeInquiryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback silently ignored if unsupported
    }
  };

  const whatsappDirectUrl = OWNER_WHATSAPP_URL;

  return (
    <section id="contact" className="bg-[#F8F7F2] text-[#0B1736] py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Direct Owner Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#9A7B1C]">
                {t.contact.kicker}
              </p>
              <h2
                style={{ textWrap: 'balance' }}
                className="font-display text-3xl sm:text-4xl font-bold text-[#0B1736]"
              >
                {t.contact.title}
              </h2>
              <p className="text-base text-slate-700 leading-relaxed">{t.contact.subtitle}</p>
            </div>

            <div className="bg-white border border-[#0B1736]/12 rounded-xl p-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <User className="w-5 h-5 text-[#9A7B1C] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-500">{t.contact.ownerLabel}</p>
                  <p className="text-base font-bold text-[#0B1736]">{content.ownerName}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-slate-100">
                <Phone className="w-5 h-5 text-[#9A7B1C] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-500">{t.contact.phoneLabel}</p>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <a
                      href={`tel:+94${content.phone.replace(/^0/, '')}`}
                      className="text-lg font-bold text-[#0B1736] hover:text-[#1D3E8A] tabular-nums"
                    >
                      {content.phone}
                    </a>
                    <span className="text-slate-300" aria-hidden="true">·</span>
                    <a
                      href={OWNER_WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-[#1D3E8A] hover:underline tabular-nums"
                    >
                      WhatsApp: {OWNER_WHATSAPP_DISPLAY}
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-4 border-t border-slate-100">
                <MapPin className="w-5 h-5 text-[#9A7B1C] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs text-slate-500">{t.contact.locationLabel}</p>
                  <p className="text-sm font-semibold text-[#0B1736]">{locationText}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
                <a
                  href={`tel:+94${content.phone.replace(/^0/, '')}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 border border-[#0B1736]/20 text-[#0B1736] text-sm font-semibold rounded-lg hover:bg-[#0B1736] hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>{t.contact.callNow}</span>
                </a>
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#102454] text-[#F3D37A] text-sm font-semibold rounded-lg hover:bg-[#060D1E] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.contact.whatsappDirect}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive WhatsApp Inquiry Form */}
          <div className="lg:col-span-7 bg-[#060D1E] text-white border border-[#D4AF37]/25 rounded-xl p-6 sm:p-8 space-y-6">
            <h3 className="font-display text-2xl font-bold text-[#F3D37A]">
              {t.contact.formTitle}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="visitor-name" className="block text-xs font-medium text-slate-300">
                  {t.contact.nameField}
                </label>
                <input
                  id="visitor-name"
                  type="text"
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                  placeholder={t.contact.namePlaceholder}
                  className="w-full px-3.5 py-2.5 bg-[#0D1A38] border border-slate-700 rounded-lg text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="visitor-phone" className="block text-xs font-medium text-slate-300">
                  {t.contact.phoneField}
                </label>
                <input
                  id="visitor-phone"
                  type="tel"
                  value={visitorPhone}
                  onChange={(e) => setVisitorPhone(e.target.value)}
                  placeholder={t.contact.phonePlaceholder}
                  className="w-full px-3.5 py-2.5 bg-[#0D1A38] border border-slate-700 rounded-lg text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="inquiry-topic" className="block text-xs font-medium text-slate-300">
                {t.contact.pigeonSelectLabel}
              </label>
              <select
                id="inquiry-topic"
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#0D1A38] border border-slate-700 rounded-lg text-sm text-white focus:outline-none focus:border-[#D4AF37]"
              >
                <option value="general">{t.contact.generalInquiryOption}</option>
                {pigeons.map((p) => (
                  <option key={p.id} value={p.id}>
                    {lang === 'en' ? p.nameEn : p.nameTa} — {formatLkr(p.priceLkr)}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="inquiry-message" className="block text-xs font-medium text-slate-300">
                {t.contact.messageField}
              </label>
              <textarea
                id="inquiry-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.contact.messagePlaceholder}
                className="w-full px-3.5 py-2.5 bg-[#0D1A38] border border-slate-700 rounded-lg text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={buildWhatsAppUrl(composeInquiryText())}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#D4AF37] text-[#060D1E] text-sm font-semibold rounded-lg hover:bg-[#F3D37A] transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.contact.sendWhatsappBtn}</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 border border-slate-700 text-slate-200 text-sm font-medium rounded-lg hover:border-[#D4AF37] hover:text-white transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? t.contact.copiedConfirmation : t.contact.copyMessageBtn}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
