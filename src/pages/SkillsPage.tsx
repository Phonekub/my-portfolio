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

// Logo Grid Component
function SkillLogos({ logos }: { logos: { name: string, url: string }[] }) {
  if (!logos || logos.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-3 mt-auto pt-6">
      {logos.map((logo, idx) => (
        <div key={idx} className="group/logo relative flex items-center justify-center p-2.5 md:p-3 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-[#0058be]/30 hover:-translate-y-1.5 transition-all duration-300">
          <img src={logo.url} alt={logo.name} className="w-7 h-7 md:w-8 md:h-8 object-contain" />
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover/logo:opacity-100 transition-opacity duration-300 bg-[#191c1e] text-white font-bold text-[10px] md:text-xs px-2.5 py-1.5 rounded-lg whitespace-nowrap pointer-events-none z-[50] shadow-xl">
            {logo.name}
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 border-solid border-t-[#191c1e] border-t-4 border-x-transparent border-x-4 border-b-0"></div>
          </div>
        </div>
      ))}
    </div>
  );
}

function VerticalSkillCard({ 
  title, icon, description, logos 
}: { 
  title: string, icon: string, description: string, logos?: { name: string, url: string }[] 
}) {
  return (
    <div className="bg-white/90 backdrop-blur-xl p-8 rounded-[2rem] border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.04)] hover:-translate-y-2 hover:shadow-[0_20px_40px_rgb(0,88,190,0.12)] transition-all duration-500 group relative flex flex-col h-full">
      <div className="absolute inset-0 rounded-[inherit] overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#0058be]/5 rounded-full blur-3xl group-hover:bg-[#0058be]/10 transition-colors duration-500 transform translate-x-1/3 -translate-y-1/3"></div>
      </div>
      
      <div className="flex items-start mb-6">
        <div className="p-4 bg-[#f7f9fb] rounded-xl border border-gray-100 text-[#0058be] group-hover:bg-[#0058be] group-hover:text-white transition-colors duration-500 shadow-inner group-hover:rotate-12">
          <span className="material-symbols-outlined text-3xl">{icon}</span>
        </div>
      </div>
      
      <h3 className="text-2xl font-extrabold text-[#191c1e] mb-3">{title}</h3>
      <p className="text-gray-500 font-medium text-sm md:text-base leading-relaxed mb-2">{description}</p>
      
      {logos && <SkillLogos logos={logos} />}
    </div>
  );
}

function HorizontalSkillCard({ 
  title, icon, description, logos 
}: { 
  title: string, icon: string, description: string, logos?: { name: string, url: string }[] 
}) {
  return (
    <div className="bg-white/90 backdrop-blur-2xl p-8 md:p-10 rounded-[2.5rem] border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:-translate-y-2 hover:shadow-[0_20px_40px_rgb(0,88,190,0.12)] transition-all duration-500 group flex flex-col md:flex-row gap-8 items-start md:items-center relative h-full">
      <div className="absolute inset-0 rounded-[inherit] overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#0058be]/5 rounded-full blur-3xl group-hover:bg-[#0058be]/10 transition-colors duration-500 transform translate-x-1/3 -translate-y-1/3"></div>
      </div>
      
      <div className="w-20 h-20 md:w-32 md:h-32 bg-[#f7f9fb] flex-shrink-0 flex items-center justify-center rounded-[1.5rem] md:rounded-[2rem] border border-gray-100 shadow-inner group-hover:bg-[#0058be] group-hover:text-white transition-colors duration-500 text-[#0058be] group-hover:rotate-6">
        <span className="material-symbols-outlined text-4xl md:text-6xl">{icon}</span>
      </div>
      
      <div className="flex-grow w-full flex flex-col h-full justify-center">
        <div className="mb-3">
          <h3 className="text-2xl md:text-3xl font-extrabold text-[#191c1e]">{title}</h3>
        </div>
        <p className="text-gray-500 font-medium text-sm md:text-base leading-relaxed">{description}</p>
        
        {logos && <SkillLogos logos={logos} />}
      </div>
    </div>
  );
}

function ToolCard({ name, iconUrl, materialIcon }: { name: string, iconUrl?: string, materialIcon?: string }) {
  return (
    <div className="bg-[#f7f9fb] backdrop-blur-md p-6 rounded-[1.5rem] border border-gray-200/60 shadow-sm hover:-translate-y-2 hover:shadow-lg hover:bg-white hover:border-[#0058be]/30 transition-all duration-300 flex flex-col items-center justify-center text-center group cursor-default">
      {iconUrl ? (
        <img src={iconUrl} alt={name} className="w-10 h-10 mb-4 transition-transform duration-300 group-hover:scale-110 object-contain" />
      ) : (
        <span className="material-symbols-outlined text-4xl text-[#0058be] mb-4 transition-transform duration-300 group-hover:scale-110">{materialIcon}</span>
      )}
      <span className="font-bold text-base text-gray-700 group-hover:text-[#0058be] transition-colors">{name}</span>
    </div>
  );
}

export default function SkillsPage() {
  const { t } = useI18n();

  return (
    <main className="py-section-padding px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto overflow-hidden min-h-screen">
      
      {/* Hero Section */}
      <section className="mb-24 mt-8 md:mt-16">
        <div className="max-w-3xl">
          <FadeIn>
            <h1 className="text-5xl md:text-7xl font-extrabold text-[#191c1e] mb-6 leading-tight tracking-tight">
              {t.skills?.pageTitle || 'ทักษะและความเชี่ยวชาญ'}
            </h1>
            <p className="text-lg md:text-xl text-gray-500 leading-relaxed">
              {t.skills?.pageSubtitle || 'เบื้องหลังการสร้างสรรค์ผลงานดิจิทัลคุณภาพ คือการเลือกใช้เครื่องมือและเทคโนโลยีที่เหมาะสม เพื่อผสานสุนทรียศาสตร์ด้านการออกแบบเข้ากับตรรกะทางวิศวกรรมซอฟต์แวร์อย่างลงตัว'}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Web Development Section */}
      <section className="mb-32">
        <FadeIn>
          <div className="flex items-center gap-4 mb-10">
            <div className="w-12 h-12 rounded-xl bg-[#0058be]/10 flex items-center justify-center text-[#0058be] shadow-inner">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>language</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#191c1e]">{t.skills?.webDevTitle || 'Web Development'}</h2>
          </div>
        </FadeIn>
        
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
           <FadeIn delay={0.1} className="h-full">
             <HorizontalSkillCard 
               title="Frontend Development"
               icon="web"
               description={t.skills?.frontendDesc || 'เทคโนโลยีและ Framework หลักสำหรับการสร้าง User Interface'}
               logos={[
                 { name: 'HTML5', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
                 { name: 'CSS3', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' },
                 { name: 'JavaScript', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
                 { name: 'TypeScript', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg' },
                 { name: 'React', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg' },
                 { name: 'Tailwind / DaisyUI', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
               ]}
             />
           </FadeIn>
           <FadeIn delay={0.2} className="h-full">
             <HorizontalSkillCard 
               title="Backend Development"
               icon="dns"
               description={t.skills?.backendDesc || 'การพัฒนา Server-side และการออกแบบระบบหลังบ้าน (RESTful APIs)'}
               logos={[
                 { name: 'Node.JS', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg' },
               ]}
             />
           </FadeIn>
        </div>
      </section>

      {/* Core Engineering Section */}
      <section className="mb-32">
        <FadeIn>
          <div className="flex items-center gap-4 mb-10">
            <div className="w-12 h-12 rounded-xl bg-[#0058be]/10 flex items-center justify-center text-[#0058be] shadow-inner">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>terminal</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#191c1e]">{t.skills?.coreDbTitle || 'Core & Database'}</h2>
          </div>
        </FadeIn>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <FadeIn delay={0.1} className="h-full">
             <VerticalSkillCard 
               title="Programming"
               icon="code_blocks"
               description={t.skills?.programmingDesc || 'ภาษาการเขียนโปรแกรมระดับพื้นฐานเพื่อออกแบบโครงสร้างลอจิกและอัลกอริทึม'}
               logos={[
                 { name: 'C', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg' },
                 { name: 'C++', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg' },
                 { name: 'Python', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg' },
               ]}
             />
           </FadeIn>
           <FadeIn delay={0.2} className="h-full">
             <VerticalSkillCard 
               title="Database"
               icon="database"
               description={t.skills?.databaseDesc || 'การจัดการและออกแบบระบบฐานข้อมูลทั้งในรูปแบบ Relational และ NoSQL'}
               logos={[
                 { name: 'MongoDB', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' },
                 { name: 'MySQL', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' },
                 { name: 'PostgreSQL', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg' },
               ]}
             />
           </FadeIn>
        </div>
      </section>

      {/* Tools Bento Grid */}
      <section className="mb-32">
        <FadeIn>
          <div className="flex items-center gap-4 mb-10">
            <div className="w-12 h-12 rounded-xl bg-[#0058be]/10 flex items-center justify-center text-[#0058be] shadow-inner">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>build</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#191c1e]">{t.skills?.toolsTitle || 'เครื่องมือและโปรแกรมที่ใช้งาน'}</h2>
          </div>
        </FadeIn>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-6">
           <FadeIn delay={0.05} className="h-full"><ToolCard name="VS Code" iconUrl="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg" /></FadeIn>
           <FadeIn delay={0.10} className="h-full"><ToolCard name="Postman" iconUrl="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg" /></FadeIn>
           <FadeIn delay={0.15} className="h-full"><ToolCard name="Figma" iconUrl="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg" /></FadeIn>
           <FadeIn delay={0.20} className="h-full"><ToolCard name="DBeaver" iconUrl="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dbeaver/dbeaver-original.svg" /></FadeIn>
           <FadeIn delay={0.25} className="h-full"><ToolCard name="Sourcetree" iconUrl="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sourcetree/sourcetree-original.svg" /></FadeIn>
           <FadeIn delay={0.30} className="h-full"><ToolCard name="MS Excel" materialIcon="table_chart" /></FadeIn>
           <FadeIn delay={0.35} className="h-full"><ToolCard name="MS Word" materialIcon="description" /></FadeIn>
           <FadeIn delay={0.40} className="h-full"><ToolCard name="Antigravity" materialIcon="auto_awesome" /></FadeIn>
        </div>
      </section>
      
    </main>
  );
}
