import { useState } from 'react';
import { useI18n } from '../../i18n/I18nProvider';

export function ContactSection() {
  const { t } = useI18n();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const copyToClipboard = (text: string, type: 'email' | 'phone') => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  return (
    <section id="contact" className="relative py-24 px-margin-mobile md:px-margin-desktop bg-gray-50 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-indigo-500/20 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-[40px] md:text-[56px] font-bold mb-4 text-gray-900">
            {(t as any).contact?.title || 'Open to New Opportunities'}
          </h2>
          <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto">
            {(t as any).contact?.description || 'ผมพร้อมที่จะนำทักษะ ประสบการณ์ และความมุ่งมั่น มาช่วยสร้างสรรค์ผลงานที่มีคุณค่าและตอบโจทย์เป้าหมายขององค์กร หากคุณกำลังมองหา Developer ที่พร้อมเรียนรู้และเติบโตไปกับทีม ติดต่อผมเพื่อพูดคุยโอกาสร่วมงานได้เลยครับ'}
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Contact Methods Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            
            {/* Email Card */}
            <div className="group relative overflow-hidden bg-white/60 backdrop-blur-xl border border-white/50 p-8 rounded-[24px] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 mx-auto bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-3xl">mail</span>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Email</h3>
                <p className="text-gray-600 font-medium text-sm mb-4">phone2546.ff@gmail.com</p>
                <button 
                  onClick={() => copyToClipboard('phone2546.ff@gmail.com', 'email')}
                  className={`inline-flex min-w-[120px] justify-center text-sm border font-semibold px-4 py-2 rounded-full items-center gap-2 transition-all duration-300 ${
                    copiedEmail 
                      ? 'bg-green-50 text-green-600 border-green-200 shadow-[0_0_10px_rgba(34,197,94,0.2)]' 
                      : 'bg-white text-gray-700 border-gray-200 hover:text-primary hover:border-primary/30 hover:bg-primary/5'
                  }`}
                >
                  <span className={`material-symbols-outlined text-[16px] transition-transform duration-300 ${copiedEmail ? 'scale-110' : ''}`}>
                    {copiedEmail ? 'check_circle' : 'content_copy'}
                  </span>
                  {copiedEmail ? ((t as any).contact?.copied || 'Copied!') : ((t as any).contact?.copyEmail || 'Copy Email')}
                </button>
              </div>
            </div>

            {/* GitHub Card */}
            <a href="https://github.com/Phonekub" target="_blank" rel="noopener noreferrer" className="block group relative overflow-hidden bg-white/60 backdrop-blur-xl border border-white/50 p-8 rounded-[24px] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-900/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative z-10 w-full">
                <div className="w-16 h-16 mx-auto bg-gray-100 text-gray-800 rounded-full flex items-center justify-center mb-4 group-hover:bg-gray-800 group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-3xl">code</span>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">GitHub</h3>
                <p className="text-gray-500 text-sm mb-4">{(t as any).contact?.githubDesc || 'ดูผลงาน Open Source'}</p>
                <span className="inline-flex text-sm text-gray-500 font-semibold group-hover:text-gray-800 items-center gap-1 transition-colors">
                  {(t as any).contact?.visitProfile || 'Visit Profile'} <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </span>
              </div>
            </a>

            {/* Phone Card */}
            <div className="group relative overflow-hidden bg-white/60 backdrop-blur-xl border border-white/50 p-8 rounded-[24px] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center">
              <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative z-10">
                <div className="w-16 h-16 mx-auto bg-green-50 text-green-500 rounded-full flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-3xl">call</span>
                </div>
                <h3 className="font-bold text-gray-900 mb-2">Phone</h3>
                <p className="text-gray-600 font-medium text-sm mb-4">089-237-4167</p>
                <button 
                  onClick={() => copyToClipboard('089-237-4167', 'phone')}
                  className={`inline-flex min-w-[120px] justify-center text-sm border font-semibold px-4 py-2 rounded-full items-center gap-2 transition-all duration-300 ${
                    copiedPhone 
                      ? 'bg-green-50 text-green-600 border-green-200 shadow-[0_0_10px_rgba(34,197,94,0.2)]' 
                      : 'bg-white text-gray-900 border-gray-200 hover:text-green-900 hover:border-green-300 hover:bg-green-50'
                  }`}
                >
                  <span className={`material-symbols-outlined text-[16px] transition-transform duration-300 ${copiedPhone ? 'scale-110' : ''}`}>
                    {copiedPhone ? 'check_circle' : 'content_copy'}
                  </span>
                  {copiedPhone ? ((t as any).contact?.copied || 'Copied!') : ((t as any).contact?.copyPhone || 'Copy Phone')}
                </button>
              </div>
            </div>

          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center max-w-lg mx-auto gap-4">
            <a 
              href="/resume-th.pdf" 
              download 
              className="flex-1 bg-primary text-white font-bold py-4 px-6 rounded-2xl hover:bg-primary/90 hover:shadow-xl hover:-translate-y-1 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 text-[15px] group shadow-md"
            >
              <span className="material-symbols-outlined text-xl transition-transform duration-300 group-hover:-translate-y-1">download</span>
              {(t as any).contact?.resumeTh || 'Resume (ภาษาไทย)'}
            </a>
            <a 
              href="/resume-en.pdf" 
              download 
              className="flex-1 bg-gray-800 text-white font-bold py-4 px-6 rounded-2xl hover:bg-gray-900 hover:shadow-xl hover:-translate-y-1 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 text-[15px] group shadow-md"
            >
              <span className="material-symbols-outlined text-xl transition-transform duration-300 group-hover:-translate-y-1">download</span>
              {(t as any).contact?.resumeEn || 'Resume (English)'}
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
