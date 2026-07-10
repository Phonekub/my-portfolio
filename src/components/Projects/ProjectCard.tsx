import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

type ProjectCardProps = {
  id: string;
  category?: string;
  subCategory?: string;
  title: string;
  description: string;
  badges: string[];
  icon: string;
  variant?: 'large' | 'small';
  images?: string[];
};

export function ProjectCard({ id, category, subCategory, title, description, icon, variant = 'large', images }: ProjectCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const containerClass = variant === 'large' ? 'md:col-span-8' : 'md:col-span-4';
  const mediaClass = variant === 'large' ? 'aspect-[16/9]' : 'aspect-square';

  // Auto-slide images
  useEffect(() => {
    if (!images || images.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    }, 5000); // เลื่อนทุก 5 วินาที

    return () => clearInterval(interval);
  }, [images]);

  return (
    <Link to={`/projects/${id}`} className={`${containerClass} group relative overflow-hidden rounded-[1.5rem] bg-white shadow-lg border border-outline-variant/20 transform transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl active:scale-[0.99] block cursor-pointer no-underline`}>
      <div className={`${mediaClass} overflow-hidden ${id === 'court-reservation-mobile'
          ? 'bg-gradient-to-br from-[#0c1020] via-[#121830] to-[#0a0d1a] p-4'
          : 'bg-gray-100'
        } flex items-center justify-center relative group`}>
        {/* Ambient blur glow for ALL images */}
        {images && images.length > 0 && id !== 'court-reservation-mobile' && (
          <img
            src={images[currentImageIndex]}
            alt="Glow Background"
            className="absolute inset-0 w-full h-full object-cover blur-xl opacity-40 scale-110 pointer-events-none select-none"
          />
        )}
        {id === 'court-reservation-mobile' && images && images.length > 0 && (
          <>
            {/* Ambient blur glow */}
            <img
              src={images[currentImageIndex]}
              alt="Glow Background"
              className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-20 scale-125 pointer-events-none select-none"
            />
            {/* Subtle tech grid pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none"></div>
          </>
        )}
        {images && images.length > 0 ? (
          <>
            <img
              src={images[currentImageIndex]}
              alt={title}
              className={
                id === 'court-reservation-mobile'
                  ? 'w-full h-full object-contain relative z-10 drop-shadow-[0_15px_30px_rgba(0,0,0,0.55)] group-hover:scale-[1.04] transition-transform duration-300'
                  : 'w-full h-full object-contain relative z-10 group-hover:scale-105 transition-transform duration-300 p-2'
              }
            />
            {(images[currentImageIndex].includes('petshop-1') || images[currentImageIndex].includes('petshop-3') || images[currentImageIndex].includes('planner-1') || images[currentImageIndex].includes('planner-2') || images[currentImageIndex].includes('planner-3') || id === 'court-reservation-mobile') && (
              <div className="absolute top-4 right-4 z-30 bg-[#0058be]/90 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg backdrop-blur-sm pointer-events-none">
                Prototype
              </div>
            )}
            {id === 'pet-shop' && !images[currentImageIndex].includes('petshop-1') && !images[currentImageIndex].includes('petshop-3') && (
              <div className="absolute top-4 right-4 z-30 bg-white/95 text-gray-900 px-3 py-1 rounded-full text-xs font-bold shadow-lg shadow-black/10 border border-gray-200/50 backdrop-blur-sm pointer-events-none">
                On Web
              </div>
            )}
            {id === 'project-planner' && !images[currentImageIndex].includes('planner-1') && !images[currentImageIndex].includes('planner-2') && !images[currentImageIndex].includes('planner-3') && (
              <div className="absolute top-4 right-4 z-30 bg-white/95 text-gray-900 px-3 py-1 rounded-full text-xs font-bold shadow-lg shadow-black/10 border border-gray-200/50 backdrop-blur-sm pointer-events-none">
                On App
              </div>
            )}
          </>
        ) : (
          <span className="material-symbols-outlined text-[64px] text-gray-400">{icon}</span>
        )}
      </div>
      <div className="p-stack-lg">
        <div className="flex gap-2 mb-4 flex-wrap">
          {category && (
            <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-semibold">
              {category}
            </span>
          )}
          {subCategory && (
            <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-semibold">
              {subCategory}
            </span>
          )}
        </div>
        <h3 className="text-2xl font-bold mb-2">{title}</h3>
        <p className="text-gray-600 text-base">{description}</p>
      </div>
    </Link>
  );
}
