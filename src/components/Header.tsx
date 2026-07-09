import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { navigationLinks } from '../data/portfolio';
import { useI18n } from '../i18n/I18nProvider';
import I18nToggle from './I18nToggle';

export function Header() {
  const { t } = useI18n();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleHomeClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  const handleLinkClick = (e: React.MouseEvent, path: string) => {
    setIsMobileMenuOpen(false);
    const isHashLink = path.includes('#');
    if (path === '/') {
      handleHomeClick();
    } else if (isHashLink) {
      if (window.location.pathname === '/') {
        e.preventDefault();
        const id = path.split('#')[1];
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
        window.history.pushState(null, '', path);
      }
    }
  };

  return (
    <header className="fixed w-full top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
      <nav className="flex justify-between items-center h-20 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto relative">
        <div className="text-2xl font-bold text-primary">{t.siteTitle}</div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-gutter items-center">
          {navigationLinks.map((link) => {
            const isHashLink = link.path.includes('#');
            return (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={(e) => handleLinkClick(e, link.path)}
                className={({ isActive }) =>
                  (isActive && !isHashLink)
                    ? 'text-primary font-bold border-b-2 border-primary pb-1 text-sm'
                    : 'text-gray-500 hover:text-primary border-b-2 border-transparent pb-1 transition-colors text-sm'
                }
              >
                {t.navigation[link.path] || link.path}
              </NavLink>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          <I18nToggle />
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-gray-600 hover:text-primary focus:outline-none flex items-center justify-center"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <span className="material-symbols-outlined text-3xl">
              {isMobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      <div 
        className={`md:hidden absolute w-full bg-white/95 backdrop-blur-md shadow-lg transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? 'max-h-[400px] border-t border-gray-100' : 'max-h-0'
        }`}
      >
        <div className="flex flex-col px-margin-mobile py-4 space-y-4">
          {navigationLinks.map((link) => {
            const isHashLink = link.path.includes('#');
            return (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={(e) => handleLinkClick(e, link.path)}
                className={({ isActive }) =>
                  (isActive && !isHashLink)
                    ? 'text-primary font-bold text-base block py-2 bg-primary/10 rounded-lg px-4'
                    : 'text-gray-600 hover:text-primary hover:bg-gray-50 transition-colors text-base block py-2 px-4 rounded-lg'
                }
              >
                {t.navigation[link.path] || link.path}
              </NavLink>
            );
          })}
        </div>
      </div>
    </header>
  );
}
