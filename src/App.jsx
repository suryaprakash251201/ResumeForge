import React, { useState, useRef } from 'react';
import { useResume } from './hooks/useResumeStore.jsx';
import Editor from './components/Editor.jsx';
import PreviewEditor from './components/PreviewEditor.jsx';
import ExportButtons from './components/ExportButtons.jsx';
import { sampleData } from './utils/sampleData.js';
import {
    FileText, Download, Eye, Edit3, Sparkles, BarChart3, Palette, ChevronDown, Github,
    Undo2, Redo2, Trash2, Upload, Database, Menu, X, Zap, CheckCircle, Clock,
    PenTool, FileUp, ArrowRight, ChevronRight, Plus
} from 'lucide-react';

/* ═══════════════════════════════════════════════════════ */
/*  LANDING PAGE                                           */
/* ═══════════════════════════════════════════════════════ */
function LandingPage({ onStart }) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
            {/* Navbar */}
            <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 z-50 no-print">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center shadow-md">
                            <FileText className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-bold bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent font-poppins">
                            ResumeForge
                        </span>
                    </div>
                    <div className="flex items-center gap-4">
                        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="btn-ghost flex items-center gap-2 text-sm">
                            <Github className="w-4 h-4" /> GitHub
                        </a>
                        <button onClick={onStart} className="btn-primary text-sm">
                            Build Resume
                        </button>
                    </div>
                </div>
            </nav>

            {/* Hero */}
            <div className="pt-32 pb-20 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-700 px-4 py-1.5 rounded-full text-sm font-medium mb-6 animate-fadeIn">
                        <Sparkles className="w-4 h-4" /> 100% Free — No login required
                    </div>
                    <h1 className="text-5xl sm:text-6xl font-extrabold text-gray-900 mb-6 leading-tight font-poppins animate-fadeIn">
                        Build your professional resume
                        <span className="bg-gradient-to-r from-primary-600 to-indigo-600 bg-clip-text text-transparent"> in 5 minutes</span>
                    </h1>
                    <p className="text-xl text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed animate-fadeIn">
                        Free forever. No credit card, no email, no sign-up.
                        ATS-optimized templates with AI-powered writing assistance.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fadeIn">
                        <button onClick={onStart} className="btn-primary text-lg px-10 py-3.5 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all">
                            <span className="flex items-center gap-2"><Zap className="w-5 h-5" /> Start Building</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* 3-Step Guide */}
            <div className="py-20 px-4 bg-white">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-14 text-gray-900 font-poppins">Three simple steps</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { icon: <Edit3 className="w-7 h-7" />, step: '1', title: 'Fill', desc: 'Enter your details in our intuitive editor with smart suggestions.' },
                            { icon: <Eye className="w-7 h-7" />, step: '2', title: 'Preview & Edit', desc: 'Preview your resume and edit directly on the page with rich formatting.' },
                            { icon: <Download className="w-7 h-7" />, step: '3', title: 'Download', desc: 'Export as PDF or DOCX — ATS-optimized and print-ready.' },
                        ].map((item, i) => (
                            <div key={i} className="relative group">
                                <div className="card hover:shadow-lg transition-all duration-300 text-center p-8 hover:-translate-y-1">
                                    <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl flex items-center justify-center mx-auto mb-5 text-primary-600 group-hover:scale-110 transition-transform">
                                        {item.icon}
                                    </div>
                                    <div className="text-xs font-bold text-primary-500 mb-2">STEP {item.step}</div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                                    <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Features */}
            <div className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-14 text-gray-900 font-poppins">Everything you need</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            { icon: <Palette />, title: '4 Templates', desc: 'Classic, Modern, Minimal & Compact layouts' },
                            { icon: <BarChart3 />, title: 'ATS Score', desc: 'Real-time optimization scoring & keyword matching' },
                            { icon: <Sparkles />, title: 'AI Assistant', desc: 'Smart bullet improvements & summary generation' },
                            { icon: <Download />, title: 'PDF & DOCX', desc: 'Export in multiple formats, print-ready' },
                            { icon: <Database />, title: 'Auto-Save', desc: 'Your data is saved locally every 2 seconds' },
                            { icon: <CheckCircle />, title: '100% Free', desc: 'No paywall, no login, no credit card — ever' },
                        ].map((f, i) => (
                            <div key={i} className="flex items-start gap-4 p-5 rounded-xl hover:bg-white hover:shadow-sm transition-all">
                                <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center text-primary-600 shrink-0">{f.icon}</div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 mb-1">{f.title}</h3>
                                    <p className="text-sm text-gray-500">{f.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="py-10 px-4 bg-white border-t border-gray-100">
                <div className="max-w-7xl mx-auto text-center text-sm text-gray-400">
                    <p>© 2025 ResumeForge. Free & open source. No data is sent to any server.</p>
                </div>
            </footer>
        </div>
    );
}

/* ═══════════════════════════════════════════════════════ */
/*  CHOOSE MODE PAGE (Upload or Manual)                    */
/* ═══════════════════════════════════════════════════════ */
function ChooseModePage({ onManual, onUpload, onBack }) {
    const { setResumeData } = useResume();

    const handleFileUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        if (file.name.endsWith('.json')) {
            try {
                const { importFromJSON } = await import('./utils/pdfExport.js');
                const data = await importFromJSON(file);
                setResumeData(data);
                onUpload();
            } catch (err) {
                alert('Failed to import JSON: ' + err.message);
            }
        } else {
            alert('Currently supports .json files. Please export your resume data as JSON first, or create a new resume manually.');
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex flex-col">
            {/* Header */}
            <nav className="bg-white/80 backdrop-blur-md border-b border-gray-100 shrink-0">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <button onClick={onBack} className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors">
                        <ChevronRight className="w-4 h-4 rotate-180" />
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
                                <FileText className="w-4 h-4 text-white" />
                            </div>
                            <span className="text-lg font-bold text-gray-800 font-poppins">ResumeForge</span>
                        </div>
                    </button>
                </div>
            </nav>

            {/* Content */}
            <div className="flex-1 flex items-center justify-center p-6">
                <div className="max-w-3xl w-full">
                    <div className="text-center mb-12">
                        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3 font-poppins">How would you like to start?</h1>
                        <p className="text-gray-500 text-lg">Choose your preferred way to build your resume</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
                        {/* Upload Existing */}
                        <label className="cursor-pointer group">
                            <input type="file" accept=".json,.pdf" onChange={handleFileUpload} className="hidden" />
                            <div className="card p-8 h-full border-2 border-transparent hover:border-primary-200 hover:shadow-lg transition-all duration-300 text-center group-hover:-translate-y-1">
                                <div className="w-20 h-20 bg-gradient-to-br from-amber-100 to-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform">
                                    <FileUp className="w-10 h-10 text-orange-500" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Upload Resume</h3>
                                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                                    Already have a resume? Upload your JSON backup file to continue editing.
                                </p>
                                <div className="inline-flex items-center gap-1 text-sm font-medium text-orange-600 group-hover:text-orange-700">
                                    Browse files <ArrowRight className="w-4 h-4" />
                                </div>
                            </div>
                        </label>

                        {/* Create New (Manual) */}
                        <button onClick={onManual} className="text-left group">
                            <div className="card p-8 h-full border-2 border-transparent hover:border-primary-200 hover:shadow-lg transition-all duration-300 text-center group-hover:-translate-y-1">
                                <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform">
                                    <PenTool className="w-10 h-10 text-primary-600" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Create New Resume</h3>
                                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                                    Start fresh with our guided form editor. Fill in your details step by step.
                                </p>
                                <div className="inline-flex items-center gap-1 text-sm font-medium text-primary-600 group-hover:text-primary-700">
                                    Start building <ArrowRight className="w-4 h-4" />
                                </div>
                            </div>
                        </button>
                    </div>

                    {/* Quick option: Load Sample */}
                    <div className="text-center mt-8">
                        <button onClick={() => { setResumeData({ ...sampleData }); onManual(); }}
                            className="text-sm text-gray-400 hover:text-primary-600 transition-colors flex items-center gap-1.5 mx-auto">
                            <Database className="w-4 h-4" /> Or load a sample resume to try it out
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

/* ═══════════════════════════════════════════════════════ */
/*  EDITOR PAGE (Full-width form — no preview)             */
/* ═══════════════════════════════════════════════════════ */
function EditorPage({ onPreview, onBack }) {
    const { resumeData, setResumeData, settings, setSettings, clearAll, undo, redo, canUndo, canRedo, getSlotNames, switchSlot, activeSlot } = useResume();
    const [showSlots, setShowSlots] = useState(false);
    const [showClearConfirm, setShowClearConfirm] = useState(false);
    const [showMobileMenu, setShowMobileMenu] = useState(false);

    const loadSample = () => {
        setResumeData({ ...sampleData });
    };

    const handleImportJSON = async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        try {
            const { importFromJSON } = await import('./utils/pdfExport.js');
            const data = await importFromJSON(file);
            setResumeData(data);
        } catch (err) {
            alert('Failed to import: ' + err.message);
        }
    };

    const isFormReady = resumeData.personalInfo?.firstName && resumeData.personalInfo?.lastName;

    return (
        <div className="h-screen flex flex-col bg-gray-50">
            {/* Top bar */}
            <div className="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-3 sm:px-5 shrink-0 no-print z-40">
                <div className="flex items-center gap-2 sm:gap-3">
                    <button onClick={onBack} className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors" title="Go back">
                        <ChevronRight className="w-5 h-5 rotate-180" />
                    </button>
                    <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
                        <FileText className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-lg font-bold text-gray-800 font-poppins hidden sm:inline">ResumeForge</span>
                    <div className="hidden sm:flex items-center gap-1 ml-3">
                        <button onClick={undo} disabled={!canUndo} className="p-1.5 rounded-lg hover:bg-gray-100 disabled:opacity-30 transition-colors" title="Undo (Ctrl+Z)">
                            <Undo2 className="w-4 h-4" />
                        </button>
                        <button onClick={redo} disabled={!canRedo} className="p-1.5 rounded-lg hover:bg-gray-100 disabled:opacity-30 transition-colors" title="Redo (Ctrl+Y)">
                            <Redo2 className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                <div className="flex items-center gap-1 sm:gap-2">
                    <button onClick={loadSample} className="btn-ghost text-xs sm:text-sm hidden sm:flex items-center gap-1">
                        <Database className="w-3.5 h-3.5" /> Sample Data
                    </button>

                    <div className="relative hidden sm:block">
                        <button onClick={() => setShowSlots(!showSlots)} className="btn-ghost text-xs sm:text-sm flex items-center gap-1">
                            <FileText className="w-3.5 h-3.5" /> Slot {activeSlot + 1} <ChevronDown className="w-3 h-3" />
                        </button>
                        {showSlots && (
                            <div className="absolute right-0 mt-1 w-48 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50 animate-fadeIn">
                                {getSlotNames().map(s => (
                                    <button key={s.slot} onClick={() => { switchSlot(s.slot); setShowSlots(false); }}
                                        className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 transition-colors ${s.slot === activeSlot ? 'bg-primary-50 text-primary-700 font-medium' : 'text-gray-700'}`}>
                                        {s.name} {s.hasData ? '' : '(empty)'}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="relative hidden sm:block">
                        <label className="btn-ghost text-xs cursor-pointer flex items-center gap-1">
                            <Upload className="w-3.5 h-3.5" /> Import
                            <input type="file" accept=".json" onChange={handleImportJSON} className="hidden" />
                        </label>
                    </div>

                    <button onClick={() => setShowClearConfirm(true)} className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors hidden sm:block" title="Clear All">
                        <Trash2 className="w-4 h-4" />
                    </button>

                    {/* Next: Preview button */}
                    <button onClick={onPreview}
                        className={`btn-primary text-sm flex items-center gap-1.5 ml-2 ${!isFormReady ? 'opacity-50 cursor-not-allowed' : ''}`}
                        disabled={!isFormReady}>
                        <Eye className="w-4 h-4" /> Preview <ArrowRight className="w-3.5 h-3.5" />
                    </button>

                    <button onClick={() => setShowMobileMenu(!showMobileMenu)} className="p-1.5 rounded-lg hover:bg-gray-100 sm:hidden">
                        {showMobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>
            </div>

            {/* Mobile menu dropdown */}
            {showMobileMenu && (
                <div className="sm:hidden bg-white border-b border-gray-200 px-4 py-3 flex flex-wrap gap-2 z-30 animate-fadeIn no-print">
                    <button onClick={() => { loadSample(); setShowMobileMenu(false); }} className="btn-ghost text-xs flex items-center gap-1">
                        <Database className="w-3.5 h-3.5" /> Sample Data
                    </button>
                    <button onClick={undo} disabled={!canUndo} className="btn-ghost text-xs flex items-center gap-1 disabled:opacity-30">
                        <Undo2 className="w-3.5 h-3.5" /> Undo
                    </button>
                    <button onClick={redo} disabled={!canRedo} className="btn-ghost text-xs flex items-center gap-1 disabled:opacity-30">
                        <Redo2 className="w-3.5 h-3.5" /> Redo
                    </button>
                    <label className="btn-ghost text-xs cursor-pointer flex items-center gap-1">
                        <Upload className="w-3.5 h-3.5" /> Import JSON
                        <input type="file" accept=".json" onChange={handleImportJSON} className="hidden" />
                    </label>
                    <button onClick={() => { setShowClearConfirm(true); setShowMobileMenu(false); }} className="btn-ghost text-xs text-red-500 flex items-center gap-1">
                        <Trash2 className="w-3.5 h-3.5" /> Clear All
                    </button>
                </div>
            )}

            {/* Main content — full width editor */}
            <div className="flex-1 overflow-y-auto">
                <div className="max-w-3xl mx-auto">
                    <Editor />

                    {/* Bottom CTA */}
                    <div className="sticky bottom-0 bg-gradient-to-t from-gray-50 via-gray-50 to-transparent p-5 flex justify-center">
                        <button onClick={onPreview}
                            className={`btn-primary text-base px-10 py-3 flex items-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all
                ${!isFormReady ? 'opacity-50 cursor-not-allowed' : ''}`}
                            disabled={!isFormReady}>
                            <Eye className="w-5 h-5" /> Preview Resume <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Clear confirm dialog */}
            {showClearConfirm && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 animate-fadeIn">
                    <div className="bg-white rounded-2xl p-6 max-w-sm mx-4 shadow-2xl">
                        <h3 className="text-lg font-bold text-gray-900 mb-2">Clear all data?</h3>
                        <p className="text-sm text-gray-500 mb-6">This will remove all content from the current resume slot. This action cannot be undone.</p>
                        <div className="flex gap-3 justify-end">
                            <button onClick={() => setShowClearConfirm(false)} className="btn-secondary text-sm">Cancel</button>
                            <button onClick={() => { clearAll(); setShowClearConfirm(false); }} className="bg-red-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors">
                                Clear All
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

/* ═══════════════════════════════════════════════════════ */
/*  APP ROOT                                               */
/* ═══════════════════════════════════════════════════════ */
export default function App() {
    // Views: landing → choose → editor → preview
    const [view, setView] = useState('landing');

    switch (view) {
        case 'choose':
            return <ChooseModePage
                onManual={() => setView('editor')}
                onUpload={() => setView('preview')}
                onBack={() => setView('landing')} />;
        case 'editor':
            return <EditorPage
                onPreview={() => setView('preview')}
                onBack={() => setView('choose')} />;
        case 'preview':
            return <PreviewEditor
                onBackToEditor={() => setView('editor')} />;
        default:
            return <LandingPage onStart={() => setView('choose')} />;
    }
}
