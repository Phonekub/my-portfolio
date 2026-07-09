import { navigationLinks } from '../data/portfolio';
import { useI18n } from '../i18n/I18nProvider';

export function Footer() {
  const year = new Date().getFullYear();
  const { t } = useI18n();

  return (
    <footer className="w-full py-stack-lg border-t border-gray-200 bg-background">
      <div className="flex flex-col md:flex-row justify-between items-center px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto gap-stack-md">
        <div className="text-2xl font-bold text-primary">{t.siteTitle}</div>

        <p className="text-gray-500 text-base">© {year} Supawit Hirunchai . Built with React & Tailwind.</p>

        <div className="flex flex-wrap justify-center gap-4 md:gap-6 mt-4 md:mt-0">
          {navigationLinks.map((link) => (
            <a
              key={link.path}
              href={link.path}
              className="text-gray-500 hover:text-primary transition-colors hover:underline text-xs font-semibold"
            >
              {t.navigation[link.path] || link.path}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
