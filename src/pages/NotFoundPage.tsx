import { Link } from 'react-router-dom';
import { useI18n } from '../i18n/I18nProvider';

export default function NotFoundPage() {
  const { t } = useI18n();

  return (
    <main className="min-h-screen flex items-center justify-center py-section-padding px-margin-mobile md:px-margin-desktop bg-gradient-to-b from-gray-50 to-white">
      <div className="text-center max-w-lg mx-auto">
        <h1 className="text-[120px] md:text-[180px] font-extrabold text-[#0058be] leading-none drop-shadow-sm mb-4">
          {(t as any).notFound?.title || '404'}
        </h1>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
          {(t as any).notFound?.subtitle || 'Page Not Found'}
        </h2>
        <p className="text-gray-600 mb-10 text-lg leading-relaxed">
          {(t as any).notFound?.description || 'The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.'}
        </p>
        <Link 
          to="/" 
          className="inline-flex bg-[#0058be] text-white font-bold py-4 px-8 rounded-full hover:bg-[#2170e4] hover:shadow-xl hover:-translate-y-1 active:scale-95 transition-all duration-300 items-center justify-center gap-2 shadow-lg shadow-[#0058be]/20"
        >
          <span className="material-symbols-outlined">home</span>
          {(t as any).notFound?.backHome || 'Back to Home'}
        </Link>
      </div>
    </main>
  );
}
