import { useI18n } from '../../i18n/I18nProvider';

export function HeroSection() {
  const { t } = useI18n();

  return (
    <section className="relative py-32 mt-10 flex flex-col justify-center items-center text-center px-margin-mobile overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary blur-[120px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] rounded-full bg-secondary-container blur-[100px]"></div>
      </div>
      <div className="relative z-10 max-w-4xl">
        <div className="overflow-hidden mb-stack-sm">
          <p className="reveal-text text-primary text-sm font-semibold uppercase tracking-widest" style={{ animationDelay: '0.1s' }}>
            {t.home.heroSubtitle}
          </p>
        </div>
        <div className="overflow-hidden mb-stack-md">
          <h1 className="reveal-text text-3xl sm:text-5xl md:text-[64px] font-bold leading-tight" style={{ animationDelay: '0.3s' }}>
            {t.home.heroTitlePrefix}
            <br />
            <span className="text-primary break-keep">{t.home.heroTitleHighlight}</span>
          </h1>
        </div>
        <div className="overflow-hidden mb-stack-lg">
          <p className="reveal-text text-gray-600 text-lg max-w-2xl mx-auto" style={{ animationDelay: '0.5s' }}>
            {t.home.heroParagraph}
          </p>
        </div>
        <div className="reveal-text flex flex-wrap justify-center gap-4" style={{ animationDelay: '0.7s' }}>
          <a className="bg-primary text-white px-8 py-4 rounded-full text-sm font-medium hover:shadow-lg hover:-translate-y-1 transition-all active:scale-95" href="#work">
            {t.home.ctaPrimary}
          </a>
          <a className="border-2 border-primary text-primary px-8 py-4 rounded-full text-sm font-medium hover:bg-primary hover:text-white hover:shadow-lg hover:-translate-y-1 transition-all active:scale-95" href="https://github.com/Phonekub" target="_blank" rel="noreferrer">
            {t.home.ctaSecondary}
          </a>
        </div>
      </div>
    </section>
  );
}
