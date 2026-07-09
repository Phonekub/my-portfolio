import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useI18n } from '../i18n/I18nProvider';

// FadeIn wrapper component
function FadeIn({ children, delay = 0, className = "" }: { children: ReactNode, delay?: number, className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          if (ref.current) observer.unobserve(ref.current);
        }
      });
    }, { threshold: 0.05, rootMargin: '50px' });
    
    if (ref.current) {
      observer.observe(ref.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={ref} 
      className={`transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className}`} 
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}

export default function AboutPage() {
  const { t } = useI18n();

  return (
    <main className="py-section-padding px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto overflow-hidden min-h-screen">
      
      {/* Hero Section */}
      <section className="mb-20 md:mb-32 mt-8 md:mt-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <FadeIn className="md:col-span-8 lg:col-span-7">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#0058be]/10 text-[#0058be] font-bold text-sm mb-6 uppercase tracking-wider">
              {t.about?.title || 'About Me'}
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold text-[#191c1e] mb-6 leading-tight tracking-tight">
              Supawit Hirunchai
            </h1>
            <p className="text-base md:text-lg text-gray-600 mb-10 max-w-2xl leading-relaxed whitespace-pre-wrap">
              {t.about?.subtitle}
            </p>
            <div className="flex mt-2">
              <a 
                href="/#contact" 
                className="bg-[#0058be] text-white font-bold py-3.5 px-8 rounded-full hover:bg-[#2170e4] hover:shadow-xl hover:-translate-y-1 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 text-[15px] group shadow-xl shadow-[#0058be]/20 w-full sm:w-fit"
              >
                <span>{t.about?.contactButton || 'ติดต่องาน'}</span>
                <span className="material-symbols-outlined text-xl group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </a>
            </div>
          </FadeIn>
          
          <div className="md:col-span-4 lg:col-span-5 relative mt-12 md:mt-0 max-w-sm mx-auto w-full">
            <FadeIn delay={0.3} className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl relative z-10 bg-gradient-to-br from-[#f7f9fb] to-[#dce3ec] border border-white/50 flex items-center justify-center group">
               {/* ใส่รูปโปรไฟล์ของคุณ โดยเอาไฟล์ไปตั้งชื่อว่า profile.jpg แล้วนำไปวางในโฟลเดอร์ public */}
               <img 
                 src="/projects/profile.jpg" 
                 alt="Supawit Hirunchai" 
                 className="absolute inset-0 w-full h-full object-cover object-[center_20%] transition-transform duration-500 group-hover:scale-105"
                 onError={(e) => {
                   // ถ้ายังไม่มีรูป จะแสดงไอคอนแทน
                   e.currentTarget.style.display = 'none';
                   e.currentTarget.parentElement?.querySelector('.fallback-icon')?.classList.remove('hidden');
                 }}
               />
               
               {/* ไอคอนสำรอง (จะแสดงถ้ายังไม่ได้ใส่รูป) */}
               <div className="fallback-icon hidden absolute inset-0 flex items-center justify-center text-[#0058be] opacity-10 pointer-events-none">
                 <span className="material-symbols-outlined text-[300px] -bottom-10 -right-10 absolute">person</span>
               </div>
               
               <div className="text-center z-10 absolute bottom-6 left-1/2 transform -translate-x-1/2">
                 <span className="inline-block py-2 px-6 rounded-full bg-white/80 text-[#0058be] font-bold shadow-sm backdrop-blur-md">
                   Computer Engineering
                 </span>
               </div>
            </FadeIn>
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-[#0058be]/20 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -top-10 -right-10 w-48 h-48 bg-[#adc6ff]/40 rounded-full blur-3xl -z-10"></div>
          </div>
        </div>
      </section>

      {/* Personal Mission Section */}
      <section className="bg-gradient-to-br from-[#f7f9fb] to-[#dce3ec]/40 py-24 md:py-32 rounded-[3rem] mb-20 md:mb-32 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-40 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="max-w-4xl mx-auto px-8 md:px-16 text-center relative z-10">
          <span className="material-symbols-outlined text-[#0058be] text-7xl mb-8 opacity-20 rotate-180">format_quote</span>
          <FadeIn>
            <h2 className="text-2xl md:text-3xl font-bold text-[#191c1e] mb-8 leading-snug">
              {t.about?.missionTitle || 'จุดมุ่งหมายในการทำงาน'}
            </h2>
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed italic">
              {t.about?.bio}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Experience Timeline Section */}
      <section className="mb-20 md:mb-32">
        <div className="text-center mb-24">
          <FadeIn>
            <h2 className="text-4xl font-extrabold text-[#191c1e] mb-6">{t.about?.journeyTitle || 'Professional Journey'}</h2>
            <div className="w-24 h-1.5 bg-[#0058be] mx-auto rounded-full"></div>
          </FadeIn>
        </div>
        
        <div className="relative space-y-16 md:space-y-32 before:absolute before:inset-0 before:ml-5 md:before:mx-auto md:before:translate-x-0 before:h-full before:w-1 before:bg-gradient-to-b before:from-[#0058be]/5 before:via-[#0058be]/20 before:to-[#0058be]/5 before:rounded-full">
          
          {/* Timeline Item 1: Experience */}
          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-24 items-center group">
            
            {/* Center Icon */}
            <div className="absolute left-0 md:left-1/2 transform translate-x-[-1px] md:-translate-x-1/2 flex items-center justify-center w-12 h-12 rounded-full border-[6px] border-white bg-[#0058be] text-white shadow-md z-10">
              <span className="material-symbols-outlined text-[20px]">work</span>
            </div>
            
            {/* Text/Decoration Side (Left on Desktop) */}
            <div className="hidden md:flex flex-col justify-center md:text-right md:pr-12 md:order-1">
               <span className="material-symbols-outlined text-[120px] text-[#0058be]/5 mb-2 -mr-6">work</span>
               <h3 className="text-2xl font-extrabold text-[#191c1e]">{t.about?.experienceTitle}</h3>
               <p className="text-[#0058be] mt-2 font-semibold text-lg">{t.about?.expSubtitle}</p>
            </div>
            
            {/* Card Side (Right on Desktop) */}
            <FadeIn className="ml-14 md:ml-0 md:order-2 bg-white/80 backdrop-blur-2xl border border-white/60 shadow-xl hover:shadow-2xl transition-all duration-300 p-8 md:p-10 rounded-[2rem] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#0058be]/5 rounded-full blur-2xl -z-10"></div>
              <div className="flex flex-col gap-6">
                <span className="text-[#0058be] bg-[#0058be]/10 px-5 py-2 rounded-full font-bold text-base w-fit shadow-sm md:hidden">
                  {t.about?.experienceTitle}
                </span>
                <ul className="space-y-5 text-gray-700 text-sm md:text-base">
                  <li className="flex items-start gap-4"><span className="material-symbols-outlined text-[#0058be] text-[20px] mt-0.5 shrink-0">star</span><span className="leading-relaxed">{t.about?.exp1}</span></li>
                  <li className="flex items-start gap-4"><span className="material-symbols-outlined text-[#0058be] text-[20px] mt-0.5 shrink-0">star</span><span className="leading-relaxed">{t.about?.exp2}</span></li>
                  <li className="flex items-start gap-4"><span className="material-symbols-outlined text-[#0058be] text-[20px] mt-0.5 shrink-0">star</span><span className="leading-relaxed">{t.about?.exp3}</span></li>
                  <li className="flex items-start gap-4"><span className="material-symbols-outlined text-[#0058be] text-[20px] mt-0.5 shrink-0">star</span><span className="leading-relaxed">{t.about?.exp4}</span></li>
                  <li className="flex items-start gap-4"><span className="material-symbols-outlined text-[#0058be] text-[20px] mt-0.5 shrink-0">star</span><span className="leading-relaxed">{t.about?.exp5}</span></li>
                </ul>
              </div>
            </FadeIn>
          </div>

          {/* Timeline Item 2: Activities */}
          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-24 items-center group">
            
            {/* Center Icon */}
            <div className="absolute left-0 md:left-1/2 transform translate-x-[-1px] md:-translate-x-1/2 flex items-center justify-center w-12 h-12 rounded-full border-[6px] border-white bg-[#0058be] text-white shadow-md z-10">
              <span className="material-symbols-outlined text-[20px]">local_activity</span>
            </div>
            
            {/* Card Side (Left on Desktop, so md:order-1) */}
            <FadeIn className="ml-14 md:ml-0 md:order-1 bg-white/80 backdrop-blur-2xl border border-white/60 shadow-xl hover:shadow-2xl transition-all duration-300 p-8 md:p-10 rounded-[2rem] relative overflow-hidden">
              <div className="absolute top-0 left-0 w-32 h-32 bg-[#0058be]/5 rounded-full blur-2xl -z-10"></div>
              <div className="flex flex-col gap-6">
                <span className="text-[#0058be] bg-[#0058be]/10 px-5 py-2 rounded-full font-bold text-base w-fit shadow-sm md:hidden">
                  {t.about?.activitiesTitle}
                </span>
                <ul className="space-y-5 text-gray-700 text-sm md:text-base">
                  <li className="flex items-start gap-4"><span className="material-symbols-outlined text-[#0058be] text-[20px] mt-0.5 shrink-0">check_circle</span><span className="leading-relaxed">{t.about?.activity1}</span></li>
                  <li className="flex items-start gap-4"><span className="material-symbols-outlined text-[#0058be] text-[20px] mt-0.5 shrink-0">check_circle</span><span className="leading-relaxed">{t.about?.activity2}</span></li>
                  <li className="flex items-start gap-4"><span className="material-symbols-outlined text-[#0058be] text-[20px] mt-0.5 shrink-0">check_circle</span><span className="leading-relaxed">{t.about?.activity3}</span></li>
                </ul>
              </div>
            </FadeIn>

            {/* Text/Decoration Side (Right on Desktop, so md:order-2) */}
            <div className="hidden md:flex flex-col justify-center md:text-left md:pl-12 md:order-2">
               <span className="material-symbols-outlined text-[120px] text-[#0058be]/5 mb-2 -ml-6">local_activity</span>
               <h3 className="text-2xl font-extrabold text-[#191c1e]">{t.about?.activitiesTitle}</h3>
               <p className="text-[#0058be] mt-2 font-semibold text-lg">{t.about?.actSubtitle}</p>
            </div>
          </div>

          {/* Timeline Item 3: Education */}
          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-24 items-center group">
            
            {/* Center Icon */}
            <div className="absolute left-0 md:left-1/2 transform translate-x-[-1px] md:-translate-x-1/2 flex items-center justify-center w-12 h-12 rounded-full border-[6px] border-white bg-[#0058be] text-white shadow-md z-10">
              <span className="material-symbols-outlined text-[20px]">school</span>
            </div>
            
            {/* Text/Decoration Side (Left on Desktop, so md:order-1) */}
            <div className="hidden md:flex flex-col justify-center md:text-right md:pr-12 md:order-1">
               <span className="material-symbols-outlined text-[120px] text-[#0058be]/5 mb-2 -mr-6">school</span>
               <h3 className="text-2xl font-extrabold text-[#191c1e]">{t.about?.educationTitle}</h3>
               <p className="text-[#0058be] mt-2 font-semibold text-lg">{t.about?.eduSubtitle}</p>
            </div>
            
            {/* Card Side (Right on Desktop, so md:order-2) */}
            <FadeIn className="ml-14 md:ml-0 md:order-2 bg-white/80 backdrop-blur-2xl border border-white/60 shadow-xl hover:shadow-2xl transition-all duration-300 p-8 md:p-10 rounded-[2rem] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#0058be]/5 rounded-full blur-2xl -z-10"></div>
              <div className="flex flex-col gap-6">
                <span className="text-[#0058be] bg-[#0058be]/10 px-5 py-2 rounded-full font-bold text-base w-fit shadow-sm md:hidden">
                  {t.about?.educationTitle}
                </span>
                
                <div className="flex flex-col gap-6">
                  {Array.isArray(t.about?.educationList) ? (
                    t.about.educationList.map((edu: any, index: number) => (
                      <div key={index} className="flex flex-col gap-2 pb-6 border-b border-gray-100 last:border-0 last:pb-0">
                        <span className="text-[#0058be] font-bold text-sm uppercase tracking-widest">{edu.year}</span>
                        <h3 className="text-xl font-bold text-[#191c1e] leading-snug">{edu.degree}</h3>
                        <p className="text-gray-600 font-medium">{edu.school}</p>
                      </div>
                    ))
                  ) : null}
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Timeline Item 4: Qualities */}
          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-24 items-center group">
            
            {/* Center Icon */}
            <div className="absolute left-0 md:left-1/2 transform translate-x-[-1px] md:-translate-x-1/2 flex items-center justify-center w-12 h-12 rounded-full border-[6px] border-white bg-[#0058be] text-white shadow-md z-10">
              <span className="material-symbols-outlined text-[20px]">psychology</span>
            </div>
            
            {/* Card Side (Left on Desktop, so md:order-1) */}
            <FadeIn className="ml-14 md:ml-0 md:order-1 bg-white/80 backdrop-blur-2xl border border-white/60 shadow-xl hover:shadow-2xl transition-all duration-300 p-8 md:p-10 rounded-[2rem] relative overflow-hidden">
              <div className="absolute top-0 left-0 w-32 h-32 bg-[#0058be]/5 rounded-full blur-2xl -z-10"></div>
              <div className="flex flex-col gap-6">
                <span className="text-[#0058be] bg-[#0058be]/10 px-5 py-2 rounded-full font-bold text-base w-fit shadow-sm md:hidden">
                  {t.about?.qualitiesTitle}
                </span>
                <ul className="space-y-5 text-gray-700 text-sm md:text-base">
                  <li className="flex items-start gap-4"><span className="material-symbols-outlined text-[#0058be] text-[20px] mt-0.5 shrink-0">verified</span><span className="leading-relaxed">{t.about?.quality1}</span></li>
                  <li className="flex items-start gap-4"><span className="material-symbols-outlined text-[#0058be] text-[20px] mt-0.5 shrink-0">verified</span><span className="leading-relaxed">{t.about?.quality2}</span></li>
                  <li className="flex items-start gap-4"><span className="material-symbols-outlined text-[#0058be] text-[20px] mt-0.5 shrink-0">verified</span><span className="leading-relaxed">{t.about?.quality3}</span></li>
                  <li className="flex items-start gap-4"><span className="material-symbols-outlined text-[#0058be] text-[20px] mt-0.5 shrink-0">verified</span><span className="leading-relaxed">{t.about?.quality4}</span></li>
                </ul>
              </div>
            </FadeIn>

            {/* Text/Decoration Side (Right on Desktop, so md:order-2) */}
            <div className="hidden md:flex flex-col justify-center md:text-left md:pl-12 md:order-2">
               <span className="material-symbols-outlined text-[120px] text-[#0058be]/5 mb-2 -ml-6">psychology</span>
               <h3 className="text-2xl font-extrabold text-[#191c1e]">{t.about?.qualitiesTitle}</h3>
               <p className="text-[#0058be] mt-2 font-semibold text-lg">{t.about?.qualSubtitle}</p>
            </div>
          </div>

        </div>
      </section>



    </main>
  );
}
