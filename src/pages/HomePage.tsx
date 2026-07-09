import { useEffect } from 'react';
import { HeroSection } from '../components/Home/HeroSection';
import { TechMarqueeSection } from '../components/Home/TechMarqueeSection';
import { ContactSection } from '../components/Home/ContactSection';
import { FeaturedProjectsSection } from '../components/Projects/FeaturedProjectsSection';
import { useLocation } from 'react-router-dom';

export default function HomePage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      setTimeout(() => {
        const id = hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  }, [hash]);

  return (
    <main>
      <HeroSection />
      <FeaturedProjectsSection previewCount={3} />
      <TechMarqueeSection />
      <ContactSection />
    </main>
  );
}
