import { useParams, useNavigate, Link } from 'react-router-dom';
import { useState } from 'react';
import { featuredProjects } from '../data/portfolio';
import { useI18n } from '../i18n/I18nProvider';

export default function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { t } = useI18n();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const project = featuredProjects.find((p) => p.id === id);

  if (!project) {
    return (
      <main className="py-section-padding px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="text-center py-16">
          <h1 className="text-[40px] font-bold mb-4">{t.projectDetails?.notFound || 'ไม่พบโปรเจค'}</h1>
          <button
            onClick={() => navigate('/projects')}
            className="text-primary font-semibold hover:underline"
          >
            {t.projectDetails?.backToProjects || 'กลับไปที่หน้าโปรเจค'}
          </button>
        </div>
      </main>
    );
  }

  // Get localized data for the project, fallback to original if not found
  const locProjectData = t.projectsData?.[project.id] || {};
  const displayTitle = locProjectData.title || project.title;
  const displayCategory = locProjectData.category || project.category;
  const displayDesc = locProjectData.fullDescription || locProjectData.description || project.fullDescription || project.description;

  return (
    <main className="py-section-padding px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
      {/* Back Button */}
      <button
        onClick={() => navigate('/projects')}
        className="group inline-flex items-center gap-3 text-gray-500 hover:text-[#191c1e] font-medium transition-colors duration-300 mb-12"
      >
        <div className="w-10 h-10 rounded-full border border-gray-200 bg-white shadow-sm flex items-center justify-center group-hover:bg-gray-50 group-hover:border-gray-300 transition-all duration-300 group-hover:-translate-x-1">
          <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'wght' 300" }}>arrow_back</span>
        </div>
        <span className="tracking-wide">{t.projectDetails?.back || 'กลับไปที่หน้าผลงาน'}</span>
      </button>

      {/* Header */}
      <div className="mb-16">
        {displayCategory && (
          <div className="mb-4">
            <span className="inline-block bg-[#0058be] text-white px-4 py-1.5 rounded-lg text-sm font-bold uppercase tracking-wider shadow-sm">
              {displayCategory}
            </span>
          </div>
        )}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
          <h1 className="text-[40px] md:text-[48px] font-bold leading-tight">{displayTitle}</h1>

        </div>
        {/* <div className="flex flex-wrap gap-3 mb-8">
          {project.badges.map((badge) => (
            <span
              key={badge}
              className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold"
            >
              {badge}
            </span>
          ))}
        </div> */}
      </div>

      {/* Project Gallery Section */}
      <div className="rounded-[1.5rem] bg-white shadow-lg border border-outline-variant/20 overflow-hidden mb-16">
        <div className={`flex items-center justify-center relative overflow-hidden ${project.id === 'court-reservation-mobile'
          ? 'py-12 bg-gradient-to-br from-[#0c1020] via-[#121830] to-[#0a0d1a]'
          : 'bg-gray-100 aspect-video'
          }`}>
          {/* Ambient blur glow for ALL images */}
          {project.images && project.images.length > 0 && project.id !== 'court-reservation-mobile' && (
            <img
              src={project.images[selectedImageIndex]}
              alt="Glow Background"
              className="absolute inset-0 w-full h-full object-cover blur-xl opacity-40 scale-110 pointer-events-none select-none"
            />
          )}

          {/* Ambient Glow & Tech Grid for Mobile Showcase */}
          {project.id === 'court-reservation-mobile' && project.images && project.images.length > 0 && (
            <>
              {/* Blurred background screenshot */}
              <img
                src={project.images[selectedImageIndex]}
                alt="Background Ambient Glow"
                className="absolute inset-0 w-full h-full object-cover blur-3xl opacity-25 scale-150 pointer-events-none select-none"
              />
              {/* Tech mesh grid pattern */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
              {/* Custom neon glows */}
              <div className="absolute -top-1/4 -left-1/4 w-[60%] h-[60%] rounded-full bg-primary/10 blur-[120px] pointer-events-none"></div>
              <div className="absolute -bottom-1/4 -right-1/4 w-[60%] h-[60%] rounded-full bg-violet-600/10 blur-[120px] pointer-events-none"></div>
            </>
          )}

          {project.images && project.images.length > 0 ? (
            <>
              <img
                src={project.images[selectedImageIndex]}
                alt={`${project.title} - ${selectedImageIndex + 1}`}
                className={`${project.id === 'court-reservation-mobile'
                  ? 'w-full h-[500px] object-contain relative z-10 drop-shadow-[0_25px_50px_rgba(0,0,0,0.65)] hover:scale-[1.02] transition-transform duration-500'
                  : 'w-full h-full object-contain relative z-10 p-4'
                  }`}
              />
              {(project.images[selectedImageIndex].includes('petshop-1') || project.images[selectedImageIndex].includes('petshop-3') || project.images[selectedImageIndex].includes('planner-1') || project.images[selectedImageIndex].includes('planner-2') || project.images[selectedImageIndex].includes('planner-3') || project.id === 'court-reservation-mobile') && (
                <div className="absolute top-6 right-6 z-30 bg-[#0058be]/90 text-white px-4 py-1.5 rounded-full text-sm font-bold shadow-lg backdrop-blur-sm pointer-events-none">
                  Prototype
                </div>
              )}
              {project.id === 'pet-shop' && !project.images[selectedImageIndex].includes('petshop-1') && !project.images[selectedImageIndex].includes('petshop-3') && (
                <div className="absolute top-6 right-6 z-30 bg-white/95 text-gray-900 px-4 py-1.5 rounded-full text-sm font-bold shadow-xl shadow-black/10 border border-gray-200/50 backdrop-blur-sm pointer-events-none">
                  On Web
                </div>
              )}
              {project.id === 'project-planner' && !project.images[selectedImageIndex].includes('planner-1') && !project.images[selectedImageIndex].includes('planner-2') && !project.images[selectedImageIndex].includes('planner-3') && (
                <div className="absolute top-6 right-6 z-30 bg-white/95 text-gray-900 px-4 py-1.5 rounded-full text-sm font-bold shadow-xl shadow-black/10 border border-gray-200/50 backdrop-blur-sm pointer-events-none">
                  On App
                </div>
              )}
              {/* Image Navigation */}
              {project.images.length > 1 && (
                <>
                  <button
                    onClick={() => setSelectedImageIndex((prev) => (prev - 1 + project.images.length) % project.images.length)}
                    className="absolute z-20 left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors"
                  >
                    <span className="material-symbols-outlined">chevron_left</span>
                  </button>
                  <button
                    onClick={() => setSelectedImageIndex((prev) => (prev + 1) % project.images.length)}
                    className="absolute z-20 right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors"
                  >
                    <span className="material-symbols-outlined">chevron_right</span>
                  </button>
                  {/* Image Counter */}
                  <div className="absolute z-20 bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                    {selectedImageIndex + 1} / {project.images.length}
                  </div>
                </>
              )}
            </>
          ) : (
            <span className="material-symbols-outlined text-[96px] text-gray-400">{project.icon}</span>
          )}
        </div>
        {/* Thumbnails */}
        {project.images && project.images.length > 1 && (
          <div className="flex gap-2 p-4 bg-gray-50 overflow-x-auto">
            {project.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImageIndex(index)}
                className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${selectedImageIndex === index ? 'border-primary' : 'border-gray-300'
                  }`}
              >
                <img
                  src={image}
                  alt={`Thumbnail ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Description */}
      <div className="prose prose-lg max-w-4xl text-gray-600 text-lg leading-relaxed mb-8">
        {displayDesc.split('\n').map((paragraph: string, index: number) => {
          const trimmed = paragraph.trim();
          if (!trimmed) return <br key={index} />;
          
          // Parse **bold text**
          const renderTextWithBold = (text: string) => {
            const parts = text.split(/(\*\*.*?\*\*)/g);
            return parts.map((part, i) => {
              if (part.startsWith('**') && part.endsWith('**')) {
                return <strong key={i} className="font-bold text-gray-900">{part.slice(2, -2)}</strong>;
              }
              return part;
            });
          };

          // Handle Bullet points (- text)
          if (trimmed.startsWith('- ')) {
            return (
              <div key={index} className="flex items-start gap-3 mb-2 pl-4">
                <span className="text-[#0058be] text-xl leading-none mt-1.5">•</span>
                <p className="m-0 flex-1">{renderTextWithBold(trimmed.substring(2))}</p>
              </div>
            );
          }

          // Handle Numbered lists (1. text or 1.text)
          const numberMatch = trimmed.match(/^([0-9]+\.)\s*(.*)/);
          if (numberMatch) {
            return (
              <div key={index} className="flex items-start gap-2 mb-2 pl-2">
                <span className="font-bold text-gray-700 min-w-[24px]">{numberMatch[1]}</span>
                <p className="m-0 flex-1">{renderTextWithBold(numberMatch[2])}</p>
              </div>
            );
          }

          // Default paragraph
          return (
            <p key={index} className="mb-4 indent-8">
              {renderTextWithBold(trimmed)}
            </p>
          );
        })}
      </div>

      {/* Additional Information */}
      {project.badges && project.badges.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
          <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-4">{t.projectDetails?.technologies || 'เทคโนโลยีและเครื่องมือที่ใช้'}</h3>
            <div className="flex flex-wrap gap-2">
              {project.badges.map((badge) => (
                <span
                  key={badge}
                  className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* <div className="bg-gray-50 p-6 rounded-lg">
            <h3 className="text-xl font-bold mb-4">{t.projectType || 'ประเภทโปรเจค'}</h3>
            <p className="text-gray-600">{project.variant === 'large' ? 'Featured Project' : 'Small Project'}</p>
          </div> */}
        </div>
      )}

      {/* Related Projects */}
      <div className="mt-16 pt-12 border-t border-gray-200">
        <h2 className="text-[32px] font-bold mb-8">{t.projectDetails?.relatedProjects || 'ผลงานอื่นๆ'}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {(() => {
            const currentIndex = featuredProjects.findIndex((p) => p.id === id);
            const otherProjects = featuredProjects.filter((p) => p.id !== id);
            
            // If we have 2 or fewer other projects, just show them
            if (otherProjects.length <= 2) return otherProjects;
            
            // Otherwise, pick 2 projects based on the current index so it varies
            const startIndex = Math.max(0, currentIndex) % otherProjects.length;
            return [
              otherProjects[startIndex],
              otherProjects[(startIndex + 1) % otherProjects.length]
            ];
          })().map((relatedProject) => {
              const relatedLoc = t.projectsData?.[relatedProject.id] || {};
              const relatedTitle = relatedLoc.title || relatedProject.title;
              const relatedDesc = relatedLoc.description || relatedProject.description;
              
              return (
              <Link
                key={relatedProject.id}
                to={`/projects/${relatedProject.id}`}
                className="group p-6 bg-white rounded-lg border border-gray-200 hover:shadow-lg transition-shadow cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  <span className="material-symbols-outlined text-3xl text-primary">{relatedProject.icon}</span>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{relatedTitle}</h3>
                    <p className="text-sm text-gray-600 mt-2 line-clamp-2">{relatedDesc}</p>
                  </div>
                </div>
              </Link>
            )})}
        </div>
      </div>
    </main>
  );
}
