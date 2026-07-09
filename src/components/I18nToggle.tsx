import { useI18n } from '../i18n/I18nProvider';

export function I18nToggle() {
  const { locale, setLocale } = useI18n();

  return (
    <div className="flex items-center gap-2">
      <button
        aria-label="ภาษาไทย"
        className={`text-sm ${locale === 'th' ? 'font-bold text-primary' : 'text-gray-500'}`}
        onClick={() => setLocale('th')}
      >
        TH
      </button>
      <button
        aria-label="English"
        className={`text-sm ${locale === 'en' ? 'font-bold text-primary' : 'text-gray-500'}`}
        onClick={() => setLocale('en')}
      >
        EN
      </button>
    </div>
  );
}

export default I18nToggle;
