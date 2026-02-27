import React, { useState, useMemo } from 'react';
import { useResume } from '../hooks/useResumeStore.jsx';
import { calculateATSScore, matchKeywords } from '../utils/atsChecker.js';
import { X, CheckCircle, AlertCircle, Search, TrendingUp } from 'lucide-react';

export default function ATSScore({ onClose }) {
    const { resumeData, settings } = useResume();
    const [jobDescription, setJobDescription] = useState('');

    const atsResult = useMemo(() => {
        return calculateATSScore(resumeData, settings.sectionOrder, settings.sectionVisibility);
    }, [resumeData, settings]);

    const keywordResult = useMemo(() => {
        if (!jobDescription.trim()) return null;
        const resumeText = JSON.stringify(resumeData);
        return matchKeywords(resumeText, jobDescription);
    }, [resumeData, jobDescription]);

    const scoreColor = atsResult.score >= 80 ? 'text-green-500' : atsResult.score >= 50 ? 'text-amber-500' : 'text-red-500';
    const scoreBg = atsResult.score >= 80 ? 'from-green-500 to-emerald-500' : atsResult.score >= 50 ? 'from-amber-500 to-orange-500' : 'from-red-500 to-rose-500';

    return (
        <div className="p-5">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-primary-600" /> ATS Score
                </h2>
                <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors">
                    <X className="w-5 h-5" />
                </button>
            </div>

            {/* Score Circle */}
            <div className="flex justify-center mb-6">
                <div className="relative w-32 h-32">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                        <circle cx="60" cy="60" r="52" fill="none" stroke="#f1f5f9" strokeWidth="10" />
                        <circle cx="60" cy="60" r="52" fill="none" stroke="url(#scoreGradient)" strokeWidth="10"
                            strokeLinecap="round" strokeDasharray={`${atsResult.score * 3.27} 327`}
                            className="transition-all duration-700" />
                        <defs>
                            <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor={atsResult.score >= 80 ? '#22c55e' : atsResult.score >= 50 ? '#f59e0b' : '#ef4444'} />
                                <stop offset="100%" stopColor={atsResult.score >= 80 ? '#10b981' : atsResult.score >= 50 ? '#f97316' : '#f43f5e'} />
                            </linearGradient>
                        </defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className={`text-3xl font-bold ${scoreColor}`}>{atsResult.score}</span>
                        <span className="text-xs text-gray-400">/ 100</span>
                    </div>
                </div>
            </div>

            {/* Checks */}
            <div className="space-y-2 mb-6">
                {atsResult.checks.map((check, i) => (
                    <div key={i} className={`flex items-center gap-2.5 p-2.5 rounded-lg text-sm ${check.pass ? 'bg-green-50' : 'bg-red-50'}`}>
                        {check.pass ? (
                            <CheckCircle className="w-4 h-4 text-green-500 shrink-0" />
                        ) : (
                            <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
                        )}
                        <span className={check.pass ? 'text-green-700' : 'text-red-700'}>{check.label}</span>
                    </div>
                ))}
            </div>

            {/* Keyword Matcher */}
            <div className="border-t border-gray-100 pt-5">
                <h3 className="text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                    <Search className="w-4 h-4" /> Keyword Matcher
                </h3>
                <p className="text-xs text-gray-500 mb-3">Paste a job description to check keyword matches</p>
                <textarea className="input-field min-h-[80px] text-sm resize-y" placeholder="Paste job description here..."
                    value={jobDescription} onChange={e => setJobDescription(e.target.value)} />

                {keywordResult && (
                    <div className="mt-3 space-y-3 animate-fadeIn">
                        <div className="flex items-center gap-2">
                            <div className={`text-lg font-bold ${keywordResult.matchRate >= 70 ? 'text-green-600' : keywordResult.matchRate >= 40 ? 'text-amber-600' : 'text-red-600'}`}>
                                {keywordResult.matchRate}%
                            </div>
                            <span className="text-sm text-gray-500">keyword match rate</span>
                        </div>

                        {keywordResult.matched.length > 0 && (
                            <div>
                                <p className="text-xs font-medium text-green-600 mb-1">✓ Matched Keywords ({keywordResult.matched.length})</p>
                                <div className="flex flex-wrap gap-1">
                                    {keywordResult.matched.slice(0, 20).map((kw, i) => (
                                        <span key={i} className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-md">{kw}</span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {keywordResult.missing.length > 0 && (
                            <div>
                                <p className="text-xs font-medium text-red-600 mb-1">✗ Missing Keywords ({keywordResult.missing.length})</p>
                                <div className="flex flex-wrap gap-1">
                                    {keywordResult.missing.slice(0, 20).map((kw, i) => (
                                        <span key={i} className="px-2 py-0.5 bg-red-100 text-red-700 text-xs rounded-md">{kw}</span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
