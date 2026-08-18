import React, { useState } from 'react';
import { COMPARISON_MATRICES } from '../data/comparisons';
import {
  FileSpreadsheet,
  Search,
  Lightbulb,
  Split,
  Layers,
  Sparkles
} from 'lucide-react';

interface ComparisonHubProps {
  language?: 'ar' | 'en' | 'bilingual';
}

export const ComparisonHub: React.FC<ComparisonHubProps> = ({ language = 'ar' }) => {
  const [selectedMatrixId, setSelectedMatrixId] = useState<string>(COMPARISON_MATRICES[0].id);
  const [searchFilter, setSearchFilter] = useState<string>('');
  const [displayMode, setDisplayMode] = useState<'bilingual' | 'ar' | 'en'>(
    language === 'en' ? 'en' : language === 'bilingual' ? 'bilingual' : 'ar'
  );
  const [showMnemonics, setShowMnemonics] = useState<boolean>(true);

  const activeMatrix = COMPARISON_MATRICES.find((m) => m.id === selectedMatrixId) || COMPARISON_MATRICES[0];
  const isRtl = displayMode === 'ar';

  const filteredRows = activeMatrix.rows.filter(
    (r) =>
      r.feature.toLowerCase().includes(searchFilter.toLowerCase()) ||
      (r.featureAr && r.featureAr.includes(searchFilter)) ||
      r.col1.toLowerCase().includes(searchFilter.toLowerCase()) ||
      (r.col1Ar && r.col1Ar.includes(searchFilter)) ||
      r.col2.toLowerCase().includes(searchFilter.toLowerCase()) ||
      (r.col2Ar && r.col2Ar.includes(searchFilter)) ||
      (r.col3 && r.col3.toLowerCase().includes(searchFilter.toLowerCase())) ||
      (r.col3Ar && r.col3Ar.includes(searchFilter))
  );

  return (
    <div className="bg-[#041618] border border-teal-900 rounded-3xl p-4 sm:p-6 text-slate-100 shadow-2xl space-y-5">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-teal-900 pb-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-3 py-1 text-xs font-black rounded-lg bg-[#8b0a1a] text-white font-mono uppercase tracking-wider shadow">
              جداول المقارنة الذهبية السريعة | Rapid Review Tables
            </span>
            <span className="text-xs text-amber-300 font-bold bg-[#020b0d] px-2.5 py-0.5 rounded-md border border-teal-950">
              مقرر د. رنا حبيب
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white mt-1.5">
            {displayMode === 'ar'
              ? activeMatrix.titleAr || activeMatrix.title
              : displayMode === 'en'
              ? activeMatrix.title
              : `${activeMatrix.titleAr || ''} (${activeMatrix.title})`}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-3xl leading-relaxed">
            {displayMode === 'ar'
              ? activeMatrix.descriptionAr || activeMatrix.description
              : activeMatrix.description}
          </p>
        </div>

        {/* Display Controls & Search Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          {/* Side-by-Side Dual View Switcher */}
          <div className="flex items-center bg-[#020b0d] p-0.5 rounded-xl border border-teal-900 text-xs">
            <button
              onClick={() => setDisplayMode('bilingual')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 ${
                displayMode === 'bilingual'
                  ? 'bg-[#8b0a1a] text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Split className="w-3.5 h-3.5" />
              <span>مزدوج</span>
            </button>
            <button
              onClick={() => setDisplayMode('ar')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                displayMode === 'ar'
                  ? 'bg-[#8b0a1a] text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              عربي
            </button>
            <button
              onClick={() => setDisplayMode('en')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                displayMode === 'en'
                  ? 'bg-[#8b0a1a] text-white shadow'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              EN
            </button>
          </div>

          <button
            onClick={() => setShowMnemonics(!showMnemonics)}
            className={`px-3 py-1.5 rounded-xl border text-xs font-black flex items-center gap-1.5 transition-all shadow ${
              showMnemonics
                ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                : 'bg-[#020b0d] border-teal-900 text-slate-400 hover:text-white'
            }`}
          >
            <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
            <span>{showMnemonics ? 'مفاتيح التذكر مفعلة 💡' : 'إظهار مفاتيح التذكر 💡'}</span>
          </button>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative w-full">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
        <input
          type="text"
          value={searchFilter}
          onChange={(e) => setSearchFilter(e.target.value)}
          placeholder="بحث في معايير المقارنة (MHC, T-bet, TAP, B7, CD28, Perforin, CLIP)..."
          className="w-full bg-[#020b0d] border border-teal-900 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400 transition-all"
        />
      </div>

      {/* Matrix Selector Navigation Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto py-1 custom-scrollbar text-xs">
        {COMPARISON_MATRICES.map((mat) => {
          const isSelected = mat.id === activeMatrix.id;
          return (
            <button
              key={mat.id}
              onClick={() => {
                setSelectedMatrixId(mat.id);
                setSearchFilter('');
              }}
              className={`px-3.5 py-2 rounded-xl whitespace-nowrap font-bold transition-all shadow flex items-center gap-1.5 cursor-pointer ${
                isSelected
                  ? 'bg-[#8b0a1a] text-white border border-red-400/40 shadow-md'
                  : 'bg-[#051a1d] border border-teal-900 text-slate-300 hover:text-white hover:bg-[#072428]'
              }`}
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-amber-300" />
              <span>{displayMode === 'ar' ? mat.titleAr || mat.title : mat.title}</span>
            </button>
          );
        })}
      </div>

      {/* High-Yield Mnemonic Key Box */}
      {showMnemonics && (activeMatrix.mnemonicKeyEn || activeMatrix.mnemonicKeyAr) && (
        <div className="bg-[#020b0d] border-2 border-amber-500/60 rounded-2xl p-4 sm:p-5 shadow-inner space-y-2 text-amber-200">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center font-black text-xs shadow">
              💡
            </span>
            <h4 className="text-xs sm:text-sm font-black text-amber-300">
              مفتاح الحفظ السريع الذهبي (Exam Mnemonic & High-Yield Rule)
            </h4>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1 text-xs sm:text-sm leading-relaxed">
            {activeMatrix.mnemonicKeyAr && (
              <div className="p-3 bg-[#051a1d] rounded-xl border border-amber-500/30 text-right font-bold text-slate-200" dir="rtl">
                <span className="text-[10px] font-black uppercase text-amber-400 block mb-0.5">القاعدة الذهبية بالعربية:</span>
                {activeMatrix.mnemonicKeyAr}
              </div>
            )}
            {activeMatrix.mnemonicKeyEn && (
              <div className="p-3 bg-[#051a1d] rounded-xl border border-teal-800 text-left font-medium text-slate-300" dir="ltr">
                <span className="text-[10px] font-black uppercase text-teal-300 block mb-0.5">English Mnemonic:</span>
                {activeMatrix.mnemonicKeyEn}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Main Comparison Table */}
      <div className="overflow-x-auto rounded-2xl border border-teal-900 bg-[#020b0d] shadow-xl">
        <table className="w-full text-start text-xs sm:text-sm border-collapse">
          <thead>
            <tr className="bg-[#8b0a1a] text-white font-extrabold">
              {activeMatrix.headers.map((h, i) => {
                const headerAr = activeMatrix.headersAr?.[i];
                return (
                  <th
                    key={i}
                    className="p-3 sm:p-4 border-r border-red-950 last:border-0 uppercase tracking-wider text-xs font-black text-left"
                  >
                    {displayMode === 'ar' ? (
                      <div dir="rtl" className="text-right">{headerAr || h}</div>
                    ) : displayMode === 'en' ? (
                      <div>{h}</div>
                    ) : (
                      <div>
                        <div>{h}</div>
                        {headerAr && (
                          <div className="text-[11px] font-normal text-amber-200 mt-0.5" dir="rtl">
                            {headerAr}
                          </div>
                        )}
                      </div>
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {filteredRows.map((row, idx) => (
              <tr
                key={idx}
                className={`border-b border-teal-950 transition-colors ${
                  row.highlight
                    ? 'bg-[#8b0a1a]/15 font-semibold'
                    : idx % 2 === 0
                    ? 'bg-[#041618] hover:bg-[#072428]'
                    : 'bg-[#020b0d] hover:bg-[#072428]'
                }`}
              >
                {/* Feature Column */}
                <td className="p-3 sm:p-4 font-bold text-white border-r border-teal-950 align-top">
                  <div className="flex items-start gap-2">
                    {row.highlight && (
                      <span className="w-2.5 h-2.5 rounded-full bg-[#8b0a1a] shrink-0 mt-1" />
                    )}
                    <div>
                      {displayMode === 'ar' ? (
                        <span className="text-amber-300 font-bold" dir="rtl">{row.featureAr || row.feature}</span>
                      ) : displayMode === 'en' ? (
                        <span className="text-teal-300 font-bold">{row.feature}</span>
                      ) : (
                        <div className="space-y-0.5">
                          <div className="text-teal-300 font-bold">{row.feature}</div>
                          {row.featureAr && (
                            <div className="text-xs text-amber-300 font-bold" dir="rtl">
                              {row.featureAr}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </td>

                {/* Column 1 */}
                <td className="p-3 sm:p-4 text-slate-200 border-r border-teal-950 leading-relaxed align-top">
                  {displayMode === 'ar' ? (
                    <div dir="rtl" className="text-right">{row.col1Ar || row.col1}</div>
                  ) : displayMode === 'en' ? (
                    <div>{row.col1}</div>
                  ) : (
                    <div className="space-y-1">
                      <div className="text-slate-300 font-medium">{row.col1}</div>
                      {row.col1Ar && (
                        <div className="text-xs text-amber-200/90 font-bold border-t border-teal-950 pt-1 text-right" dir="rtl">
                          {row.col1Ar}
                        </div>
                      )}
                    </div>
                  )}
                </td>

                {/* Column 2 */}
                <td className="p-3 sm:p-4 text-slate-200 border-r border-teal-950 leading-relaxed align-top">
                  {displayMode === 'ar' ? (
                    <div dir="rtl" className="text-right">{row.col2Ar || row.col2}</div>
                  ) : displayMode === 'en' ? (
                    <div>{row.col2}</div>
                  ) : (
                    <div className="space-y-1">
                      <div className="text-slate-300 font-medium">{row.col2}</div>
                      {row.col2Ar && (
                        <div className="text-xs text-amber-200/90 font-bold border-t border-teal-950 pt-1 text-right" dir="rtl">
                          {row.col2Ar}
                        </div>
                      )}
                    </div>
                  )}
                </td>

                {/* Column 3 (If available) */}
                {row.col3 && (
                  <td className="p-3 sm:p-4 text-slate-200 border-r border-teal-950 leading-relaxed align-top">
                    {displayMode === 'ar' ? (
                      <div dir="rtl" className="text-right">{row.col3Ar || row.col3}</div>
                    ) : displayMode === 'en' ? (
                      <div>{row.col3}</div>
                    ) : (
                      <div className="space-y-1">
                        <div className="text-slate-300 font-medium">{row.col3}</div>
                        {row.col3Ar && (
                          <div className="text-xs text-amber-200/90 font-bold border-t border-teal-950 pt-1 text-right" dir="rtl">
                            {row.col3Ar}
                          </div>
                        )}
                      </div>
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
