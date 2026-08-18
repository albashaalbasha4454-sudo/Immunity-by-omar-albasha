import React, { useState } from 'react';
import { MasterLectureHub } from './components/MasterLectureHub';
import { ComparisonHub } from './components/ComparisonHub';
import { PathogenMatrix } from './components/PathogenMatrix';
import { QuizEngine } from './components/QuizEngine';
import { AuthorContactModal } from './components/AuthorContactModal';
import {
  Bug,
  Award,
  FileSpreadsheet,
  Dna,
  BookOpen,
  Sparkles,
  Phone,
  Layers,
  GraduationCap
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<
    'masterCurriculum' | 'comparisons' | 'pathogens' | 'quiz'
  >('masterCurriculum');
  const [language, setLanguage] = useState<'ar' | 'en' | 'bilingual'>('ar');
  const [showAuthorModal, setShowAuthorModal] = useState<boolean>(false);

  const isRtl = language === 'ar';

  const selectTab = (tab: typeof activeTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      dir={isRtl ? 'rtl' : 'ltr'}
      className="min-h-screen bg-[#031215] text-slate-100 font-sans selection:bg-[#8b0a1a] selection:text-white pb-12"
    >
      {/* Sleek, Sticky Navigation Header */}
      <header className="border-b border-teal-900/80 bg-[#051a1d]/95 backdrop-blur-md sticky top-0 z-40 shadow-lg">
        <div className="max-w-5xl mx-auto px-2.5 sm:px-4 md:px-6">
          <div className="flex flex-wrap items-center justify-between py-2 sm:py-2.5 gap-2">
            {/* Title & Badge */}
            <div className="flex items-center gap-2 min-w-0 flex-1 sm:flex-initial">
              <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-[#8b0a1a] flex items-center justify-center text-white shrink-0 border border-red-400/40 shadow">
                <Dna className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-red-100" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-[11px] sm:text-xs">
                  <span className="font-extrabold text-amber-300 shrink-0">أ.د. رنا حبيب</span>
                  <span className="text-slate-500">•</span>
                  <span className="text-slate-300 font-bold truncate">المناعة الخلوية (CMI) - 53 شريحة</span>
                </div>
              </div>
            </div>

            {/* Author Distinction Button & Language Switcher */}
            <div className="flex items-center gap-1.5 shrink-0 ml-auto sm:ml-0">
              <button
                onClick={() => setShowAuthorModal(true)}
                className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 rounded-xl bg-gradient-to-r from-[#8b0a1a] to-[#a81023] hover:from-[#a81023] hover:to-[#8b0a1a] text-white font-extrabold text-[11px] sm:text-xs border border-amber-400 shadow transition-all cursor-pointer transform hover:scale-105 active:scale-95"
                title="تواصل مع الطالب عمر ياسر (الباشا) لطلب الملخصات"
              >
                <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-300 shrink-0 animate-pulse" />
                <span className="font-black truncate">عمر ياسر (الباشا)</span>
              </button>

              <div className="flex items-center bg-[#020b0d] p-0.5 rounded-lg border border-teal-900">
                <button
                  onClick={() => setLanguage('ar')}
                  className={`px-1.5 sm:px-2 py-0.5 text-[10px] font-bold rounded transition-all ${
                    language === 'ar' ? 'bg-[#8b0a1a] text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  عربي
                </button>
                <button
                  onClick={() => setLanguage('en')}
                  className={`px-1.5 sm:px-2 py-0.5 text-[10px] font-bold rounded transition-all ${
                    language === 'en' ? 'bg-[#8b0a1a] text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  EN
                </button>
                <button
                  onClick={() => setLanguage('bilingual')}
                  className={`px-1.5 sm:px-2 py-0.5 text-[10px] font-bold rounded transition-all ${
                    language === 'bilingual' ? 'bg-[#8b0a1a] text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {isRtl ? 'مزدوج' : 'Dual'}
                </button>
              </div>
            </div>
          </div>

          {/* Unified Primary Navigation Tabs - Responsive Grid on Mobile, Flex on Desktop */}
          <nav className="grid grid-cols-2 sm:flex sm:items-center sm:overflow-x-auto gap-1 sm:gap-1.5 py-1.5 border-t border-teal-950 text-xs">
            <button
              onClick={() => selectTab('masterCurriculum')}
              className={`flex items-center justify-center sm:justify-start gap-1.5 px-2.5 sm:px-3 py-2 sm:py-1.5 rounded-xl font-bold transition-all cursor-pointer text-center sm:text-start ${
                activeTab === 'masterCurriculum'
                  ? 'bg-[#8b0a1a] text-white shadow border border-red-400/40'
                  : 'text-slate-300 hover:text-white hover:bg-[#072428]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span className="truncate">{isRtl ? '1. المنهج الملخص' : '1. Master Hub'}</span>
            </button>

            <button
              onClick={() => selectTab('comparisons')}
              className={`flex items-center justify-center sm:justify-start gap-1.5 px-2.5 sm:px-3 py-2 sm:py-1.5 rounded-xl font-bold transition-all cursor-pointer text-center sm:text-start ${
                activeTab === 'comparisons'
                  ? 'bg-[#8b0a1a] text-white shadow border border-red-400/40'
                  : 'text-slate-300 hover:text-white hover:bg-[#072428]'
              }`}
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span className="truncate">{isRtl ? '2. جداول المقارنة' : '2. Rapid Tables'}</span>
            </button>

            <button
              onClick={() => selectTab('pathogens')}
              className={`flex items-center justify-center sm:justify-start gap-1.5 px-2.5 sm:px-3 py-2 sm:py-1.5 rounded-xl font-bold transition-all cursor-pointer text-center sm:text-start ${
                activeTab === 'pathogens'
                  ? 'bg-[#8b0a1a] text-white shadow border border-red-400/40'
                  : 'text-slate-300 hover:text-white hover:bg-[#072428]'
              }`}
            >
              <Bug className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span className="truncate">{isRtl ? '3. مصفوفة الجراثيم' : '3. Pathogens'}</span>
            </button>

            <button
              onClick={() => selectTab('quiz')}
              className={`flex items-center justify-center sm:justify-start gap-1.5 px-2.5 sm:px-3 py-2 sm:py-1.5 rounded-xl font-bold transition-all cursor-pointer text-center sm:text-start ${
                activeTab === 'quiz'
                  ? 'bg-[#8b0a1a] text-white shadow border border-red-400/40'
                  : 'text-slate-300 hover:text-white hover:bg-[#072428]'
              }`}
            >
              <Award className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="truncate">{isRtl ? '4. بنك الأسئلة' : '4. Exam Quiz'}</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Main Container Content */}
      <main className="max-w-5xl mx-auto px-2.5 sm:px-4 md:px-6 py-3 sm:py-4 overflow-x-hidden">
        {/* Tab 1: Master Curriculum (Consolidated 6 Chapters with Visuals & Slide-by-Slide toggle) */}
        {activeTab === 'masterCurriculum' && <MasterLectureHub language={language} />}

        {/* Tab 2: Rapid Review Comparison Tables */}
        {activeTab === 'comparisons' && <ComparisonHub language={language} />}

        {/* Tab 3: Pathogen Matrix & Elimination Mechanisms */}
        {activeTab === 'pathogens' && <PathogenMatrix language={language} />}

        {/* Tab 4: Comprehensive Exam Quiz Engine */}
        {activeTab === 'quiz' && <QuizEngine language={language} />}

        {/* Academic Footer with Direct CTA */}
        <footer className="mt-8 sm:mt-10 pt-4 border-t border-teal-950 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400 text-center sm:text-start">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 leading-relaxed">
            <span>إعداد وتلخيص:</span>
            <strong className="text-amber-300 font-bold">الطالب عمر ياسر (الباشا)</strong>
            <span>• هاتف / واتساب:</span>
            <strong className="font-mono text-slate-200">0960648360</strong>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 w-full sm:w-auto">
            <a
              href="tel:0960648360"
              className="flex-1 sm:flex-initial px-3 py-1.5 rounded-lg bg-[#8b0a1a] text-white text-[11px] font-bold flex items-center justify-center gap-1 hover:bg-[#a81023] transition-all"
            >
              <Phone className="w-3 h-3" />
              <span>اتصال مباشر</span>
            </a>
            <button
              onClick={() => setShowAuthorModal(true)}
              className="flex-1 sm:flex-initial px-3 py-1.5 rounded-lg bg-[#061f23] hover:bg-[#0a2e34] text-amber-300 border border-teal-800 text-[11px] font-bold cursor-pointer text-center"
            >
              خدمات التلخيص 📋
            </button>
          </div>
        </footer>
      </main>

      {/* Author & Distinctive Value Modal */}
      <AuthorContactModal
        isOpen={showAuthorModal}
        onClose={() => setShowAuthorModal(false)}
        language={language}
      />
    </div>
  );
}
