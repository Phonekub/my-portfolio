import { useI18n } from '../../i18n/I18nProvider';
import { techStack } from '../../data/portfolio';

export function TechMarqueeSection() {
  const { t } = useI18n();

  return (
    <section className="py-24 bg-surface-container-lowest overflow-hidden">
      <div className="max-w-container-max mx-auto px-margin-mobile text-center mb-12">
        <p className="text-gray-500 text-xs font-semibold uppercase tracking-[0.24em]">
          {t.home.techStackLabel}
        </p>
      </div>
      {/* Duplicate the items so the marquee loops seamlessly */}
      <div className="overflow-hidden">
        <div className="flex space-x-12 animate-[marquee_20s_linear_infinite] whitespace-nowrap opacity-40 hover:pause">
          {[...techStack, ...techStack].map((tech, i) => (
            <span key={`${tech}-${i}`} className="text-[32px] font-bold">{tech}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
