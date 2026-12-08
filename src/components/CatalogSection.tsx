import { useState } from 'react';
import { CheckCircle2, Info, MessageCircle, Search, X, XCircle } from 'lucide-react';
import { UI_COPY } from '../data/translations';
import {
  Language,
  PigeonCategory,
  PigeonListing,
  PigeonStatus,
  SiteContent,
  buildWhatsAppUrl,
  formatLkr,
} from '../types/loft';
import { SafeImage } from './SafeImage';

interface CatalogSectionProps {
  lang: Language;
  content: SiteContent;
  pigeons: PigeonListing[];
  loading: boolean;
  categoryFilter: 'all' | PigeonCategory;
  onChangeCategoryFilter: (cat: 'all' | PigeonCategory) => void;
  searchQuery: string;
  onChangeSearchQuery: (q: string) => void;
}

export function CatalogSection({
  lang,
  content,
  pigeons,
  loading,
  categoryFilter,
  onChangeCategoryFilter,
  searchQuery,
  onChangeSearchQuery,
}: CatalogSectionProps) {
  const [statusFilter, setStatusFilter] = useState<'all' | PigeonStatus>('all');
  const [selectedPigeon, setSelectedPigeon] = useState<PigeonListing | null>(null);
  const t = UI_COPY[lang];

  const hasDemoItems = pigeons.some((p) => p.isDemo);

  const filteredPigeons = pigeons.filter((item) => {
    if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
    if (statusFilter !== 'all' && item.status !== statusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const haystack = [
        item.nameEn,
        item.nameTa,
        item.breedEn,
        item.breedTa,
        item.plumageColor || '',
        item.ringNumber || '',
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  const buildPigeonInquiryUrl = (pigeon: PigeonListing) => {
    const name = lang === 'en' ? pigeon.nameEn : pigeon.nameTa;
    const breed = lang === 'en' ? pigeon.breedEn : pigeon.breedTa;
    const msg =
      lang === 'en'
        ? `Hello ${content.ownerName}, I am interested in "${name}" (${breed}, ${formatLkr(pigeon.priceLkr)}) listed on AASH LOFT PESALAI, MANNAR.`
        : `வணக்கம் ${content.ownerName}, ஆஷ் லாஃப்ட் பேசாலை, மன்னார் இணையதளத்தில் உள்ள "${name}" (${breed}, ${formatLkr(pigeon.priceLkr)}) புறா குறித்து கேட்க விரும்புகிறேன்.`;
    return buildWhatsAppUrl(msg);
  };

  return (
    <section
      id="available"
      className="bg-[#060D1E] text-white py-20 lg:py-28 border-t border-[#D4AF37]/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="space-y-3 max-w-2xl">
          <p className="text-xs font-semibold tracking-widest uppercase text-[#D4AF37]">
            {t.catalog.kicker}
          </p>
          <h2
            style={{ textWrap: 'balance' }}
            className="font-display text-3xl sm:text-4xl font-bold text-white"
          >
            {t.catalog.title}
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">{t.catalog.subtitle}</p>
        </div>

        {/* Clear Demo Sample Notice */}
        {hasDemoItems && (
          <div className="bg-[#0D1A38] border border-[#D4AF37]/30 rounded-xl p-4 sm:p-5 flex items-start gap-3.5">
            <Info className="w-5 h-5 text-[#F3D37A] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-semibold text-[#F3D37A]">{t.catalog.demoNoticeTitle}</p>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {t.catalog.demoNoticeBody}
              </p>
            </div>
          </div>
        )}

        {/* Filter & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-[#0B1530] border border-[#D4AF37]/15 rounded-xl p-4">
          <div className="flex flex-wrap items-center gap-3">
            {/* Category Tabs */}
            <div className="inline-flex items-center p-1 rounded-lg bg-[#060D1E]">
              <button
                type="button"
                onClick={() => onChangeCategoryFilter('all')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  categoryFilter === 'all'
                    ? 'bg-[#D4AF37] text-[#060D1E]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {t.catalog.filterAll}
              </button>
              <button
                type="button"
                onClick={() => onChangeCategoryFilter('racing')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  categoryFilter === 'racing'
                    ? 'bg-[#D4AF37] text-[#060D1E]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {t.catalog.filterRacing}
              </button>
              <button
                type="button"
                onClick={() => onChangeCategoryFilter('fancy')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  categoryFilter === 'fancy'
                    ? 'bg-[#D4AF37] text-[#060D1E]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {t.catalog.filterFancy}
              </button>
            </div>

            {/* Availability Tabs */}
            <div className="inline-flex items-center p-1 rounded-lg bg-[#060D1E]">
              <button
                type="button"
                onClick={() => setStatusFilter('all')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  statusFilter === 'all'
                    ? 'bg-[#1D3E8A] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {t.catalog.statusAll}
              </button>
              <button
                type="button"
                onClick={() => setStatusFilter('available')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  statusFilter === 'available'
                    ? 'bg-[#1D3E8A] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {t.catalog.statusAvailable}
              </button>
              <button
                type="button"
                onClick={() => setStatusFilter('sold')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  statusFilter === 'sold'
                    ? 'bg-[#1D3E8A] text-white'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {t.catalog.statusSold}
              </button>
            </div>
          </div>

          {/* Search */}
          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onChangeSearchQuery(e.target.value)}
              placeholder={t.catalog.searchPlaceholder}
              className="w-full pl-10 pr-4 py-2 bg-[#060D1E] border border-slate-700 rounded-lg text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-[#D4AF37]"
            />
          </div>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="bg-[#0D1A38] border border-[#D4AF37]/15 rounded-xl overflow-hidden animate-pulse"
              >
                <div className="aspect-[4/3] bg-[#102454]" />
                <div className="p-6 space-y-3">
                  <div className="h-4 bg-[#102454] rounded w-1/3" />
                  <div className="h-6 bg-[#102454] rounded w-3/4" />
                  <div className="h-4 bg-[#102454] rounded w-full" />
                </div>
              </div>
            ))}
          </div>
        ) : filteredPigeons.length === 0 ? (
          <div className="bg-[#0D1A38] border border-[#D4AF37]/20 rounded-xl p-12 text-center space-y-4">
            <h3 className="text-lg font-semibold text-white">{t.catalog.emptyTitle}</h3>
            <p className="text-sm text-slate-300 max-w-md mx-auto">{t.catalog.emptyBody}</p>
            <button
              type="button"
              onClick={() => {
                onChangeCategoryFilter('all');
                setStatusFilter('all');
                onChangeSearchQuery('');
              }}
              className="px-5 py-2.5 bg-[#D4AF37] text-[#060D1E] font-semibold text-sm rounded-lg hover:bg-[#F3D37A] transition-colors cursor-pointer"
            >
              {t.catalog.resetFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredPigeons.map((pigeon) => {
              const name = lang === 'en' ? pigeon.nameEn : pigeon.nameTa;
              const breed = lang === 'en' ? pigeon.breedEn : pigeon.breedTa;
              const age = lang === 'en' ? pigeon.ageEn : pigeon.ageTa;
              const description = lang === 'en' ? pigeon.descriptionEn : pigeon.descriptionTa;
              const isAvailable = pigeon.status === 'available';

              return (
                <article
                  key={pigeon.id}
                  className="bg-[#0D1A38] border border-[#D4AF37]/20 rounded-xl overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <div
                      onClick={() => setSelectedPigeon(pigeon)}
                      className="relative aspect-[4/3] bg-[#060D1E] overflow-hidden cursor-pointer group"
                    >
                      <SafeImage
                        src={pigeon.photoUrl}
                        alt={name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        fallbackTitle={name}
                      />
                    </div>

                    <div className="p-6 space-y-3">
                      {/* Unboxed clean metadata + accessible status indicator */}
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="text-slate-300 truncate">
                          {breed} <span aria-hidden="true">·</span> {age}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 font-semibold whitespace-nowrap shrink-0 ${
                            isAvailable ? 'text-emerald-400' : 'text-amber-400'
                          }`}
                        >
                          {isAvailable ? (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          ) : (
                            <XCircle className="w-3.5 h-3.5" />
                          )}
                          {isAvailable ? t.catalog.availableBadge : t.catalog.soldBadge}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-white leading-snug">{name}</h3>

                      <div className="flex items-baseline justify-between gap-3">
                        <p className="text-lg font-bold text-[#F3D37A] tabular-nums">
                          {formatLkr(pigeon.priceLkr)}
                        </p>
                        {pigeon.isDemo && (
                          <span className="text-xs text-slate-400">{t.catalog.demoTag}</span>
                        )}
                      </div>

                      <p className="text-sm text-slate-300 leading-relaxed line-clamp-3">
                        {description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedPigeon(pigeon)}
                      className="px-4 py-2.5 text-xs font-semibold border border-[#D4AF37]/40 text-[#F3D37A] rounded-lg hover:bg-[#102454] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {t.catalog.viewDetails}
                    </button>
                    <a
                      href={buildPigeonInquiryUrl(pigeon)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#D4AF37] text-[#060D1E] text-xs font-semibold rounded-lg hover:bg-[#F3D37A] transition-colors whitespace-nowrap shrink-0"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>{t.catalog.inquireWhatsapp}</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Pigeon Detail Modal */}
      {selectedPigeon && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedPigeon(null)}
        >
          <div
            className="bg-[#0D1A38] border border-[#D4AF37]/30 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="aspect-[4/3] md:aspect-auto bg-[#060D1E]">
                <SafeImage
                  src={selectedPigeon.photoUrl}
                  alt={lang === 'en' ? selectedPigeon.nameEn : selectedPigeon.nameTa}
                  className="w-full h-full object-cover"
                  fallbackTitle={
                    lang === 'en' ? selectedPigeon.nameEn : selectedPigeon.nameTa
                  }
                />
              </div>

              <div className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-[#D4AF37]">
                        {selectedPigeon.category === 'racing'
                          ? t.catalog.filterRacing
                          : t.catalog.filterFancy}
                        {selectedPigeon.isDemo ? ` · ${t.catalog.demoTag}` : ''}
                      </p>
                      <h3 className="font-display text-2xl font-bold text-white mt-1">
                        {lang === 'en' ? selectedPigeon.nameEn : selectedPigeon.nameTa}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedPigeon(null)}
                      aria-label={t.catalog.closeModal}
                      className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-[#102454] transition-colors cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <p className="text-2xl font-bold text-[#F3D37A] tabular-nums">
                    {formatLkr(selectedPigeon.priceLkr)}
                  </p>

                  <dl className="grid grid-cols-2 gap-3 py-3 border-t border-b border-[#D4AF37]/20 text-xs">
                    <div>
                      <dt className="text-slate-400">{t.catalog.breedLabel}</dt>
                      <dd className="text-white font-semibold mt-0.5">
                        {lang === 'en' ? selectedPigeon.breedEn : selectedPigeon.breedTa}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-400">{t.catalog.ageLabel}</dt>
                      <dd className="text-white font-semibold mt-0.5">
                        {lang === 'en' ? selectedPigeon.ageEn : selectedPigeon.ageTa}
                      </dd>
                    </div>
                    {selectedPigeon.ringNumber && (
                      <div>
                        <dt className="text-slate-400">{t.catalog.ringLabel}</dt>
                        <dd className="text-white font-semibold mt-0.5 tabular-nums">
                          {selectedPigeon.ringNumber}
                        </dd>
                      </div>
                    )}
                    {selectedPigeon.plumageColor && (
                      <div>
                        <dt className="text-slate-400">{t.catalog.plumageLabel}</dt>
                        <dd className="text-white font-semibold mt-0.5">
                          {selectedPigeon.plumageColor}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <p className="text-sm text-slate-200 leading-relaxed">
                    {lang === 'en'
                      ? selectedPigeon.descriptionEn
                      : selectedPigeon.descriptionTa}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={buildPigeonInquiryUrl(selectedPigeon)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#D4AF37] text-[#060D1E] text-sm font-semibold rounded-lg hover:bg-[#F3D37A] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t.catalog.inquireWhatsapp}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedPigeon(null)}
                    className="px-4 py-3 text-sm font-medium text-slate-300 border border-slate-700 rounded-lg hover:text-white hover:border-slate-500 transition-colors cursor-pointer"
                  >
                    {t.catalog.closeModal}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
