import React, { useState } from 'react';
import { useResume } from '../hooks/useResumeStore.jsx';
import { improveBullet, generateSummary, suggestSkills } from '../utils/aiSuggestions.js';
import { X, Sparkles, Wand2, Lightbulb, Key, Loader2, Copy, Check, Brain } from 'lucide-react';

export default function AIAssistant({ onClose }) {
    const { resumeData, setResumeData, apiKey, setApiKey } = useResume();
    const [activeTab, setActiveTab] = useState('bullet');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState('');
    const [copied, setCopied] = useState(false);
    const [bulletInput, setBulletInput] = useState('');
    const [suggestedSkills, setSuggestedSkills] = useState([]);

    const handleImproveBullet = async () => {
        if (!bulletInput.trim()) return;
        setLoading(true);
        setResult('');
        try {
            const improved = await improveBullet(bulletInput, apiKey);
            setResult(improved);
        } catch (e) {
            setResult('Failed to generate suggestions. Please try again.');
        }
        setLoading(false);
    };

    const handleGenerateSummary = async () => {
        setLoading(true);
        setResult('');
        try {
            const title = resumeData.personalInfo?.title || '';
            const allSkills = (resumeData.skills || []).flatMap(c => c.items).filter(Boolean);
            const summary = await generateSummary(title, allSkills, apiKey);
            setResult(summary);
        } catch (e) {
            setResult('Failed to generate summary. Please try again.');
        }
        setLoading(false);
    };

    const handleSuggestSkills = async () => {
        setLoading(true);
        setSuggestedSkills([]);
        try {
            const title = resumeData.personalInfo?.title || '';
            const skills = await suggestSkills(title, apiKey);
            setSuggestedSkills(skills);
        } catch (e) {
            setSuggestedSkills(['Failed to fetch suggestions']);
        }
        setLoading(false);
    };

    const applySummary = () => {
        if (result) {
            setResumeData(prev => ({ ...prev, summary: result }));
            setResult('');
        }
    };

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const tabs = [
        { id: 'bullet', label: 'Improve Bullet', icon: <Wand2 className="w-4 h-4" /> },
        { id: 'summary', label: 'Generate Summary', icon: <Brain className="w-4 h-4" /> },
        { id: 'skills', label: 'Suggest Skills', icon: <Lightbulb className="w-4 h-4" /> },
    ];

    return (
        <div className="p-5">
            <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-primary-600" /> AI Assistant
                </h2>
                <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors">
                    <X className="w-5 h-5" />
                </button>
            </div>

            {/* API Key */}
            <div className="mb-5 p-3 bg-gray-50 rounded-xl">
                <label className="text-xs font-medium text-gray-600 flex items-center gap-1 mb-1.5">
                    <Key className="w-3 h-3" /> Groq API Key (optional — for better results)
                </label>
                <input className="input-field text-sm" type="password" placeholder="gsk_..." value={apiKey}
                    onChange={e => setApiKey(e.target.value)} />
                <p className="text-[11px] text-gray-400 mt-1">Free tier: llama3-70b. Without key, local templates are used.</p>
            </div>

            {/* Tabs */}
            <div className="flex gap-1 mb-4 bg-gray-100 p-1 rounded-xl">
                {tabs.map(tab => (
                    <button key={tab.id} onClick={() => { setActiveTab(tab.id); setResult(''); setSuggestedSkills([]); }}
                        className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-medium transition-all
              ${activeTab === tab.id ? 'bg-white text-primary-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
                        {tab.icon} {tab.label}
                    </button>
                ))}
            </div>

            {/* Content */}
            {activeTab === 'bullet' && (
                <div className="space-y-3">
                    <div>
                        <label className="label">Paste a bullet point to improve</label>
                        <textarea className="input-field min-h-[80px] text-sm resize-y" placeholder="e.g. Managed a team of engineers..."
                            value={bulletInput} onChange={e => setBulletInput(e.target.value)} />
                    </div>
                    <button onClick={handleImproveBullet} disabled={loading || !bulletInput.trim()}
                        className="btn-primary w-full text-sm flex items-center justify-center gap-2 disabled:opacity-50">
                        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Wand2 className="w-4 h-4" />}
                        {loading ? 'Improving...' : 'Improve This Bullet'}
                    </button>
                </div>
            )}

            {activeTab === 'summary' && (
                <div className="space-y-3">
                    <p className="text-sm text-gray-500">
                        Generate a professional summary based on your <strong>{resumeData.personalInfo?.title || 'job title'}</strong> and skills.
                    </p>
                    <button onClick={handleGenerateSummary} disabled={loading}
                        className="btn-primary w-full text-sm flex items-center justify-center gap-2 disabled:opacity-50">
                        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Brain className="w-4 h-4" />}
                        {loading ? 'Generating...' : 'Generate Summary'}
                    </button>
                </div>
            )}

            {activeTab === 'skills' && (
                <div className="space-y-3">
                    <p className="text-sm text-gray-500">
                        Suggest relevant skills for <strong>{resumeData.personalInfo?.title || 'your role'}</strong>.
                    </p>
                    <button onClick={handleSuggestSkills} disabled={loading}
                        className="btn-primary w-full text-sm flex items-center justify-center gap-2 disabled:opacity-50">
                        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lightbulb className="w-4 h-4" />}
                        {loading ? 'Suggesting...' : 'Suggest Skills'}
                    </button>

                    {suggestedSkills.length > 0 && (
                        <div className="p-3 bg-primary-50 rounded-xl animate-fadeIn">
                            <p className="text-xs font-medium text-primary-700 mb-2">Suggested Skills:</p>
                            <div className="flex flex-wrap gap-1.5">
                                {suggestedSkills.map((skill, i) => (
                                    <span key={i} className="px-3 py-1 bg-white text-primary-700 text-xs rounded-lg border border-primary-200 shadow-sm">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Result */}
            {result && (
                <div className="mt-4 p-4 bg-gradient-to-br from-primary-50 to-indigo-50 rounded-xl border border-primary-100 animate-fadeIn">
                    <div className="flex items-start justify-between gap-2">
                        <p className="text-sm text-gray-800 leading-relaxed">{result}</p>
                        <button onClick={() => copyToClipboard(result)} className="shrink-0 p-1.5 rounded-lg hover:bg-white/80 transition-colors" title="Copy">
                            {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4 text-gray-400" />}
                        </button>
                    </div>
                    {activeTab === 'summary' && (
                        <button onClick={applySummary} className="mt-3 text-sm text-primary-600 hover:text-primary-700 font-medium">
                            ✓ Apply to Summary
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}
