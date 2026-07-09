import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/I18nProvider';
import { featuredProjects } from '../../data/portfolio';
import { ProjectCard } from './ProjectCard';

type FeaturedProjectsSectionProps = {
  previewCount?: number;
};

// Extract unique categories from projects, excluding specific ones we want to group under "Other"
const excludedCategories = ['Competition', 'IoT & Hardware'];
const allCategories = featuredProjects.flatMap(p => {
  const cats = [(p as any).category];
  if ((p as any).subCategory) cats.push((p as any).subCategory);
  return cats;
});
const uniqueCategories = Array.from(new Set(allCategories.filter(c => c && !excludedCategories.includes(c))));
const FILTER_CATEGORIES = ['All', ...uniqueCategories, 'Other'];

export function FeaturedProjectsSection({ previewCount }: FeaturedProjectsSectionProps) {
  const { t } = useI18n();
  const [activeCategory, setActiveCategory] = useState('All');
  
  const isShowAll = !previewCount;
  
  const filteredProjects = isShowAll && activeCategory !== 'All' 
    ? featuredProjects.filter(p => {
        const cat = (p as any).category;
        const subCat = (p as any).subCategory;
        if (activeCategory === 'Other') {
          return excludedCategories.includes(cat) || (subCat && excludedCategories.includes(subCat)) || (!cat && !subCat);
        }
        return cat === activeCategory || subCat === activeCategory;
      })
    : featuredProjects;
    
  const projectsToShow = previewCount ? filteredProjects.slice(0, previewCount) : filteredProjects;

  return (
    <section className="py-section-padding px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto" id="work">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-stack-md">
        <div className="max-w-xl">
          <h2 className="text-[40px] font-bold mb-4">{isShowAll ? (t.projects as any).allTitle || t.projects.featuredTitle : t.projects.featuredTitle}</h2>
          <p className="text-gray-500 text-lg">{t.projects.featuredDescription}</p>
        </div>
        {previewCount ? (
          <Link
            to="/projects"
            className="text-primary font-semibold hover:underline"
          >
            {t.projects.viewAll}
          </Link>
        ) : null}
      </div>

      {isShowAll && (
        <div className="flex flex-wrap items-center gap-3 mb-12 overflow-x-auto pb-4 no-scrollbar">
          {FILTER_CATEGORIES.map((cat) => (
            <button
              key={cat as string}
              onClick={() => setActiveCategory(cat as string)}
              className={`px-5 py-2.5 rounded-full font-bold text-sm transition-all duration-300 whitespace-nowrap ${
                activeCategory === cat
                  ? 'bg-[#0058be] text-white shadow-[0_4px_12px_rgb(0,88,190,0.3)]'
                  : 'bg-white text-[#0058be] border border-[#0058be]/20 hover:bg-[#0058be]/10'
              }`}
            >
              {cat as string}
            </button>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {projectsToShow.length > 0 ? (
          projectsToShow.map((project) => {
            const locProjectData = t.projectsData?.[project.id] || {};
            const displayTitle = locProjectData.title || project.title;
            const displayCategory = locProjectData.category || (project as any).category;
            const displayDesc = locProjectData.description || project.description;

            return (
            <ProjectCard
              key={project.id}
              id={project.id}
              category={displayCategory}
              subCategory={(project as any).subCategory}
              title={displayTitle}
              description={displayDesc}
              badges={project.badges}
              icon={project.icon}
              variant={project.variant}
              images={project.images}
            />
          )})
        ) : (
          <div className="col-span-12 py-16 text-center">
            <span className="material-symbols-outlined text-6xl text-gray-300 mb-4 block">inbox</span>
            <p className="text-gray-500 font-medium text-lg">{t.projects?.noProjects || 'ยังไม่มีผลงานในหมวดหมู่นี้'}</p>
          </div>
        )}
      </div>
    </section>
  );
}
