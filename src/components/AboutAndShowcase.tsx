import { useState } from 'react';
import { ArrowRight, Feather } from 'lucide-react';
import { ABOUT_LOFT_IMAGE_PATH, BREED_GUIDE } from '../data/loftData';
import { UI_COPY } from '../data/translations';
import { Language, PigeonCategory, SiteContent } from '../types/loft';
import { SafeImage } from './SafeImage';

interface AboutAndShowcaseProps {
  lang: Language;
  content: SiteContent;
  onSelectCategoryForCatalog: (category: PigeonCategory | 'all', searchTerm?: string) => void;
}

export function AboutAndShowcase({
  lang,
  content,
  onSelectCategoryForCatalog,
}: AboutAndShowcaseProps) {
  const [breedFilter, setBreedFilter] = useState<'all' | PigeonCategory>('all');
  const t = UI_COPY[lang];

  const aboutTitle = lang === 'en' ? content.aboutTitleEn : content.aboutTitleTa;
  const aboutBody = lang === 'en' ? content.aboutBodyEn : content.aboutBodyTa;
  const racingIntro = lang === 'en' ? content.racingIntroEn : content.racingIntroTa;
  const fancyIntro = lang === 'en' ? content.fancyIntroEn : content.fancyIntroTa;

  const filteredBreeds =
    breedFilter === 'all'
      ? BREED_GUIDE
      : BREED_GUIDE.filter((item) => item.category === breedFilter);

  const jumpToCatalog = (category: PigeonCategory | 'all', searchTerm = '') => {
    onSelectCategoryForCatalog(category, searchTerm);
    const el = document.getElementById('available');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* 2. About AASH LOFT */}
      <section id="about" className="bg-[#F8F7F2] text-[#0B1736] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6">
              <div className="h-full min-h-[320px] rounded-xl overflow-hidden border border-[#0B1736]/10 bg-[#0D1A38]">
                <SafeImage
                  src={ABOUT_LOFT_IMAGE_PATH}
                  alt="Aash Loft coastal teak pigeon aviary in Pesalai, Mannar"
                  className="w-full h-full object-cover"
                  fallbackTitle="AASH LOFT PESALAI"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#9A7B1C]">
                  {t.about.kicker}
                </p>
                <h2
                  style={{ textWrap: 'balance' }}
                  className="font-display text-3xl sm:text-4xl font-bold text-[#0B1736] leading-tight"
                >
                  {aboutTitle}
                </h2>
                <p className="text-base text-slate-700 leading-relaxed">{aboutBody}</p>
              </div>

              <div className="divide-y divide-[#0B1736]/10 border-t border-b border-[#0B1736]/10">
                <div className="py-4">
                  <h3 className="text-sm font-semibold text-[#0B1736]">
                    01. {t.about.pillar1Title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">{t.about.pillar1Desc}</p>
                </div>
                <div className="py-4">
                  <h3 className="text-sm font-semibold text-[#0B1736]">
                    02. {t.about.pillar2Title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">{t.about.pillar2Desc}</p>
                </div>
                <div className="py-4">
                  <h3 className="text-sm font-semibold text-[#0B1736]">
                    03. {t.about.pillar3Title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">{t.about.pillar3Desc}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 & 4. Racing Pigeons & Fancy Pigeons */}
      <section id="racing" className="bg-[#060D1E] text-white py-20 lg:py-28 border-t border-[#D4AF37]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Racing Pigeons */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#D4AF37]">
                  {t.showcase.racingKicker}
                </p>
                <h2
                  style={{ textWrap: 'balance' }}
                  className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight"
                >
                  {t.showcase.racingTitle}
                </h2>
                <p className="text-base text-slate-300 leading-relaxed">{racingIntro}</p>

                <ul className="space-y-3 pt-2 border-t border-[#D4AF37]/20">
                  {t.showcase.racingTraits.map((trait, idx) => (
                    <li key={idx} className="text-sm text-slate-200 leading-relaxed">
                      <span className="text-[#D4AF37] font-semibold mr-2 tabular-nums">
                        0{idx + 1}.
                      </span>
                      {trait}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => jumpToCatalog('racing')}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#102454] border border-[#D4AF37]/40 text-[#F3D37A] text-sm font-semibold rounded-lg hover:bg-[#D4AF37] hover:text-[#060D1E] transition-colors cursor-pointer"
                >
                  <span>{t.showcase.viewRacingStock}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="rounded-xl overflow-hidden border border-[#D4AF37]/20 bg-[#0D1A38] aspect-[4/3] sm:aspect-auto sm:h-full">
                <SafeImage
                  src="/src/assets/images/pigeon_blue_bar_homer_1796711953385.jpg"
                  alt="Blue-bar racing homing pigeon with iridescent neck feathers"
                  className="w-full h-full object-cover"
                  fallbackTitle="Blue-Bar Homer"
                />
              </div>
              <div className="rounded-xl overflow-hidden border border-[#D4AF37]/20 bg-[#0D1A38] aspect-[4/3] sm:aspect-auto sm:h-full">
                <SafeImage
                  src="/src/assets/images/pigeon_dark_checker_racer_1796711952681.jpg"
                  alt="Dark checker racing pigeon with charcoal slate wings"
                  className="w-full h-full object-cover"
                  fallbackTitle="Dark Checker Homer"
                />
              </div>
            </div>
          </div>

          {/* Fancy Pigeons */}
          <div
            id="fancy"
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch pt-16 border-t border-[#D4AF37]/15"
          >
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="h-full min-h-[300px] rounded-xl overflow-hidden border border-[#D4AF37]/20 bg-[#0D1A38]">
                <SafeImage
                  src="/src/assets/images/pigeon_fancy_oriental_frill_1796711955145.jpg"
                  alt="Bronze-laced Oriental Frill ornamental fancy pigeon"
                  className="w-full h-full object-cover"
                  fallbackTitle="Oriental Frill Fancy"
                />
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-semibold tracking-widest uppercase text-[#D4AF37]">
                  {t.showcase.fancyKicker}
                </p>
                <h2
                  style={{ textWrap: 'balance' }}
                  className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight"
                >
                  {t.showcase.fancyTitle}
                </h2>
                <p className="text-base text-slate-300 leading-relaxed">{fancyIntro}</p>

                <ul className="space-y-3 pt-2 border-t border-[#D4AF37]/20">
                  {t.showcase.fancyTraits.map((trait, idx) => (
                    <li key={idx} className="text-sm text-slate-200 leading-relaxed">
                      <span className="text-[#D4AF37] font-semibold mr-2 tabular-nums">
                        0{idx + 1}.
                      </span>
                      {trait}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => jumpToCatalog('fancy')}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#102454] border border-[#D4AF37]/40 text-[#F3D37A] text-sm font-semibold rounded-lg hover:bg-[#D4AF37] hover:text-[#060D1E] transition-colors cursor-pointer"
                >
                  <span>{t.showcase.viewFancyStock}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Different Pigeon Breeds */}
      <section id="breeds" className="bg-[#F8F7F2] text-[#0B1736] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#0B1736]/10 pb-8">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-semibold tracking-widest uppercase text-[#9A7B1C]">
                {t.breeds.kicker}
              </p>
              <h2
                style={{ textWrap: 'balance' }}
                className="font-display text-3xl sm:text-4xl font-bold text-[#0B1736]"
              >
                {t.breeds.title}
              </h2>
              <p className="text-base text-slate-700 leading-relaxed">{t.breeds.subtitle}</p>
            </div>

            <div className="inline-flex items-center p-1 rounded-lg bg-[#EAE7DC] self-start">
              <button
                type="button"
                onClick={() => setBreedFilter('all')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  breedFilter === 'all'
                    ? 'bg-[#0B1736] text-[#F3D37A]'
                    : 'text-slate-700 hover:text-[#0B1736]'
                }`}
              >
                {t.breeds.allFilter}
              </button>
              <button
                type="button"
                onClick={() => setBreedFilter('racing')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  breedFilter === 'racing'
                    ? 'bg-[#0B1736] text-[#F3D37A]'
                    : 'text-slate-700 hover:text-[#0B1736]'
                }`}
              >
                {t.breeds.racingFilter}
              </button>
              <button
                type="button"
                onClick={() => setBreedFilter('fancy')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  breedFilter === 'fancy'
                    ? 'bg-[#0B1736] text-[#F3D37A]'
                    : 'text-slate-700 hover:text-[#0B1736]'
                }`}
              >
                {t.breeds.fancyFilter}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredBreeds.map((breed) => {
              const name = lang === 'en' ? breed.nameEn : breed.nameTa;
              const origin = lang === 'en' ? breed.originEn : breed.originTa;
              const specialty = lang === 'en' ? breed.specialtyEn : breed.specialtyTa;
              const plumage = lang === 'en' ? breed.plumageEn : breed.plumageTa;
              const catLabel =
                breed.category === 'racing' ? t.breeds.racingFilter : t.breeds.fancyFilter;

              return (
                <article
                  key={breed.id}
                  className="bg-white border border-[#0B1736]/12 rounded-xl overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    {breed.image ? (
                      <div className="aspect-[4/3] bg-[#0D1A38] overflow-hidden">
                        <SafeImage
                          src={breed.image}
                          alt={name}
                          className="w-full h-full object-cover"
                          fallbackTitle={name}
                        />
                      </div>
                    ) : (
                      <div className="aspect-[4/3] bg-gradient-to-br from-[#0B1736] to-[#16306B] p-6 flex flex-col justify-between text-white">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-[#F3D37A]">{catLabel}</span>
                          <Feather className="w-5 h-5 text-[#D4AF37]" strokeWidth={1.5} />
                        </div>
                        <p className="font-display text-lg font-bold text-white leading-snug">
                          {name}
                        </p>
                      </div>
                    )}

                    <div className="p-5 space-y-3">
                      <p className="text-xs font-medium text-[#9A7B1C]">
                        {catLabel} <span aria-hidden="true">·</span> {origin}
                      </p>
                      <h3 className="text-base font-bold text-[#0B1736] leading-snug">{name}</h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{specialty}</p>
                      <p className="text-xs text-slate-500 pt-2 border-t border-slate-100">
                        <span className="font-semibold text-slate-700">{t.breeds.plumageLabel}:</span>{' '}
                        {plumage}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 pb-5">
                    <button
                      type="button"
                      onClick={() => jumpToCatalog(breed.category, breed.filterKey)}
                      className="w-full py-2.5 px-4 text-xs font-semibold text-[#0B1736] border border-[#0B1736]/20 rounded-lg hover:bg-[#0B1736] hover:text-[#F3D37A] transition-colors cursor-pointer"
                    >
                      {t.breeds.filterStockBtn}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
