import React, { useState, useRef, useCallback, useEffect } from 'react';
import { useResume } from '../hooks/useResumeStore.jsx';
import Preview from './Preview.jsx';
import TemplateSelector from './TemplateSelector.jsx';
import ATSScore from './ATSScore.jsx';
import AIAssistant from './AIAssistant.jsx';
import ExportButtons from './ExportButtons.jsx';
import { calculateATSScore } from '../utils/atsChecker.js';
import {
    Undo2, Redo2, Bold, Italic, Underline, Link as LinkIcon, Strikethrough,
    AlignLeft, AlignCenter, AlignRight, AlignJustify,
    Type, Heading1, Heading2, List, ListOrdered, Quote,
    ChevronLeft, ChevronRight, ArrowLeft, MousePointerClick,
    Sparkles, PenLine, LayoutGrid, BarChart3,
    ZoomIn, ZoomOut, Maximize2, Download,
    Settings, Palette, Image, Minus, Plus, RotateCcw,
    Copy, Scissors, ClipboardPaste, Search, Replace,
    Highlighter, Superscript, Subscript, RemoveFormatting,
    Printer, FileDown, Share2
} from 'lucide-react';

export default function PreviewEditor({ onBackToEditor }) {
    const { resumeData, setResumeData, settings, setSettings, undo, redo, canUndo, canRedo } = useResume();
    const [showTemplates, setShowTemplates] = useState(false);
    const [showATS, setShowATS] = useState(false);
    const [showAI, setShowAI] = useState(false);
    const [editMode, setEditMode] = useState(true);
    const [activeElement, setActiveElement] = useState(null);
    const [zoom, setZoom] = useState(100);
    const [fontSize, setFontSize] = useState(3); // 1-7 range for execCommand
    const [textColor, setTextColor] = useState('#000000');
    const [showFontSize, setShowFontSize] = useState(false);
    const [showColorPicker, setShowColorPicker] = useState(false);
    const [showFindReplace, setShowFindReplace] = useState(false);
    const [findText, setFindText] = useState('');
    const [replaceText, setReplaceText] = useState('');
    const previewRef = useRef(null);
    const containerRef = useRef(null);

    const atsResult = React.useMemo(() => {
        return calculateATSScore(resumeData, settings.sectionOrder, settings.sectionVisibility);
    }, [resumeData, settings]);

    // Handle inline editing
    const handlePreviewClick = useCallback((e) => {
        if (!editMode) return;
        const target = e.target;
        if (target.closest('#resume-preview') && !target.isContentEditable) {
            const tagName = target.tagName.toLowerCase();
            const isTextElement = ['h1', 'h2', 'h3', 'h4', 'p', 'span', 'li', 'div', 'td', 'th'].includes(tagName);

            if (isTextElement && target.textContent.trim().length > 0) {
                if (activeElement && activeElement !== target) {
                    activeElement.contentEditable = 'false';
                    activeElement.classList.remove('ring-2', 'ring-blue-400', 'outline-none', 'cursor-text', 'bg-blue-50/50');
                }
                target.contentEditable = 'true';
                target.classList.add('ring-2', 'ring-blue-400', 'outline-none', 'cursor-text', 'bg-blue-50/50');
                target.focus();
                setActiveElement(target);
            }
        }
    }, [editMode, activeElement]);

    const handlePreviewBlur = useCallback((e) => {
        const target = e.target;
        if (target.isContentEditable) {
            target.contentEditable = 'false';
            target.classList.remove('ring-2', 'ring-blue-400', 'outline-none', 'cursor-text', 'bg-blue-50/50');
            syncEditToData(target);
            setActiveElement(null);
        }
    }, [resumeData]);

    const syncEditToData = (target) => {
        const text = target.textContent.trim();
        const previewEl = document.getElementById('resume-preview');
        if (!previewEl) return;

        const h1 = previewEl.querySelector('h1');
        if (target === h1) {
            const parts = text.split(/\s+/);
            setResumeData(prev => ({
                ...prev,
                personalInfo: { ...prev.personalInfo, firstName: parts[0] || '', lastName: parts.slice(1).join(' ') || '' }
            }));
            return;
        }

        const titleEl = previewEl.querySelector('h1 + p, h1 ~ p:first-of-type');
        if (titleEl && target === titleEl) {
            setResumeData(prev => ({
                ...prev,
                personalInfo: { ...prev.personalInfo, title: text }
            }));
            return;
        }

        const summaryH2 = Array.from(previewEl.querySelectorAll('h2')).find(h =>
            h.textContent.toLowerCase().includes('summary') || h.textContent.toLowerCase().includes('about')
        );
        if (summaryH2) {
            const nextP = summaryH2.parentElement?.querySelector('p');
            if (target === nextP) {
                setResumeData(prev => ({ ...prev, summary: text }));
                return;
            }
        }

        if (target.tagName.toLowerCase() === 'li') {
            setResumeData(prev => {
                const newData = JSON.parse(JSON.stringify(prev));
                for (const exp of newData.experience) {
                    for (let i = 0; i < exp.bullets.length; i++) {
                        if (exp.bullets[i].substring(0, 15) === target.dataset?.originalText?.substring(0, 15)) {
                            exp.bullets[i] = text;
                            return newData;
                        }
                    }
                }
                return newData;
            });
        }
    };

    // Formatting commands that work on contentEditable elements
    const execCmd = (command, value = null) => {
        // Focus the active element to ensure execCommand works
        if (activeElement) {
            activeElement.focus();
        }
        document.execCommand(command, false, value);
    };

    const handleKeyDown = useCallback((e) => {
        if (e.ctrlKey || e.metaKey) {
            switch (e.key) {
                case 'b': e.preventDefault(); document.execCommand('bold', false, null); break;
                case 'i': e.preventDefault(); document.execCommand('italic', false, null); break;
                case 'u': e.preventDefault(); document.execCommand('underline', false, null); break;
                case 'z': e.preventDefault(); undo(); break;
                case 'y': e.preventDefault(); redo(); break;
                case 'f': e.preventDefault(); setShowFindReplace(prev => !prev); break;
            }
        }
    }, [undo, redo]);

    useEffect(() => {
        const preview = document.getElementById('resume-preview');
        if (preview) {
            preview.addEventListener('click', handlePreviewClick);
            preview.addEventListener('blur', handlePreviewBlur, true);
            preview.addEventListener('keydown', handleKeyDown, true);
            return () => {
                preview.removeEventListener('click', handlePreviewClick);
                preview.removeEventListener('blur', handlePreviewBlur, true);
                preview.removeEventListener('keydown', handleKeyDown, true);
            };
        }
    }, [handlePreviewClick, handlePreviewBlur, handleKeyDown]);

    const handleFind = () => {
        if (findText && window.find) {
            window.find(findText);
        }
    };

    const handleReplace = () => {
        if (findText && replaceText) {
            const sel = window.getSelection();
            if (sel.toString() === findText) {
                document.execCommand('insertText', false, replaceText);
            }
            handleFind();
        }
    };

    const scoreColor = atsResult.score >= 80 ? 'text-green-500' : atsResult.score >= 50 ? 'text-amber-500' : 'text-red-500';
    const scoreBg = atsResult.score >= 80 ? 'bg-green-50 border-green-200' : atsResult.score >= 50 ? 'bg-amber-50 border-amber-200' : 'bg-red-50 border-red-200';

    const FONT_SIZES = [
        { label: '8px', value: 1 },
        { label: '10px', value: 2 },
        { label: '12px', value: 3 },
        { label: '14px', value: 4 },
        { label: '18px', value: 5 },
        { label: '24px', value: 6 },
        { label: '36px', value: 7 },
    ];

    const COLORS = ['#000000', '#374151', '#DC2626', '#EA580C', '#D97706', '#16A34A', '#2563EB', '#7C3AED', '#DB2777', '#0891B2'];

    return (
        <div className="h-screen flex flex-col bg-white">
            {/* ═══ PRIMARY TOOLBAR ═══ */}
            <div className="h-12 bg-slate-800 flex items-center justify-between px-2 sm:px-4 shrink-0 no-print z-50 border-b border-slate-700">
                {/* Left: Back + Logo */}
                <div className="flex items-center gap-2">
                    <button onClick={onBackToEditor}
                        className="flex items-center gap-1.5 text-slate-300 hover:text-white px-2.5 py-1.5 rounded-lg hover:bg-slate-700 transition-colors text-sm font-medium">
                        <ArrowLeft className="w-4 h-4" /> <span className="hidden sm:inline">Editor</span>
                    </button>
                    <div className="w-px h-6 bg-slate-600 mx-1 hidden sm:block"></div>
                    <span className="text-sm font-semibold text-slate-300 hidden sm:inline">My Resume</span>
                </div>

                {/* Center: Quick Actions */}
                <div className="flex items-center gap-1">
                    <ToolButton icon={<Undo2 className="w-4 h-4" />} label="Undo" onClick={undo} disabled={!canUndo} />
                    <ToolButton icon={<Redo2 className="w-4 h-4" />} label="Redo" onClick={redo} disabled={!canRedo} />
                    <div className="w-px h-5 bg-slate-600 mx-1"></div>
                    <ToolButton icon={<Search className="w-4 h-4" />} label="Find" onClick={() => setShowFindReplace(!showFindReplace)} />
                    <ToolButton icon={<Printer className="w-3.5 h-3.5" />} label="Print" onClick={() => window.print()} />
                </div>

                {/* Right: Export */}
                <div className="flex items-center gap-1">
                    <ToolButton icon={<Settings className="w-4 h-4" />} label="Settings" onClick={() => setShowTemplates(true)} />
                    <ExportButtons previewRef={previewRef} />
                </div>
            </div>

            {/* ═══ SECONDARY TOOLBAR (Formatting — White) ═══ */}
            <div className="h-10 bg-gray-50 border-b border-gray-200 flex items-center px-2 sm:px-4 gap-0.5 overflow-x-auto no-print z-40">
                {/* Font Size */}
                <div className="relative">
                    <button onClick={() => setShowFontSize(!showFontSize)}
                        className="flex items-center gap-1 px-2 py-1 rounded text-xs font-medium text-gray-600 hover:bg-gray-200 transition-colors min-w-[60px]">
                        <Type className="w-3.5 h-3.5" /> {FONT_SIZES.find(f => f.value === fontSize)?.label || '12px'}
                    </button>
                    {showFontSize && (
                        <div className="absolute top-full left-0 mt-1 bg-white rounded-lg shadow-xl border border-gray-200 py-1 z-50">
                            {FONT_SIZES.map(f => (
                                <button key={f.value} onClick={() => { execCmd('fontSize', f.value); setFontSize(f.value); setShowFontSize(false); }}
                                    className="w-full text-left px-3 py-1 text-sm hover:bg-gray-100 text-gray-700">{f.label}</button>
                            ))}
                        </div>
                    )}
                </div>

                <Separator />

                {/* Text Format */}
                <FormatButton icon={<Bold className="w-3.5 h-3.5" />} tooltip="Bold (Ctrl+B)" onClick={() => execCmd('bold')} />
                <FormatButton icon={<Italic className="w-3.5 h-3.5" />} tooltip="Italic (Ctrl+I)" onClick={() => execCmd('italic')} />
                <FormatButton icon={<Underline className="w-3.5 h-3.5" />} tooltip="Underline (Ctrl+U)" onClick={() => execCmd('underline')} />
                <FormatButton icon={<Strikethrough className="w-3.5 h-3.5" />} tooltip="Strikethrough" onClick={() => execCmd('strikeThrough')} />

                <Separator />

                {/* Text Color */}
                <div className="relative">
                    <button onClick={() => setShowColorPicker(!showColorPicker)}
                        className="p-1.5 rounded hover:bg-gray-200 transition-colors flex items-center gap-0.5" title="Text Color">
                        <Highlighter className="w-3.5 h-3.5 text-gray-600" />
                        <div className="w-3 h-1 rounded-sm" style={{ backgroundColor: textColor }}></div>
                    </button>
                    {showColorPicker && (
                        <div className="absolute top-full left-0 mt-1 bg-white rounded-lg shadow-xl border border-gray-200 p-2 z-50 flex flex-wrap gap-1 w-[130px]">
                            {COLORS.map(c => (
                                <button key={c} onClick={() => { execCmd('foreColor', c); setTextColor(c); setShowColorPicker(false); }}
                                    className="w-5 h-5 rounded border border-gray-200 hover:scale-125 transition-transform"
                                    style={{ backgroundColor: c }}></button>
                            ))}
                        </div>
                    )}
                </div>

                <Separator />

                {/* Alignment */}
                <FormatButton icon={<AlignLeft className="w-3.5 h-3.5" />} tooltip="Align Left" onClick={() => execCmd('justifyLeft')} />
                <FormatButton icon={<AlignCenter className="w-3.5 h-3.5" />} tooltip="Align Center" onClick={() => execCmd('justifyCenter')} />
                <FormatButton icon={<AlignRight className="w-3.5 h-3.5" />} tooltip="Align Right" onClick={() => execCmd('justifyRight')} />
                <FormatButton icon={<AlignJustify className="w-3.5 h-3.5" />} tooltip="Justify" onClick={() => execCmd('justifyFull')} />

                <Separator />

                {/* Lists */}
                <FormatButton icon={<List className="w-3.5 h-3.5" />} tooltip="Bullet List" onClick={() => execCmd('insertUnorderedList')} />
                <FormatButton icon={<ListOrdered className="w-3.5 h-3.5" />} tooltip="Numbered List" onClick={() => execCmd('insertOrderedList')} />

                <Separator />

                {/* Link + Clear */}
                <FormatButton icon={<LinkIcon className="w-3.5 h-3.5" />} tooltip="Insert Link" onClick={() => {
                    const url = prompt('Enter URL:');
                    if (url) execCmd('createLink', url);
                }} />
                <FormatButton icon={<RemoveFormatting className="w-3.5 h-3.5" />} tooltip="Clear Formatting" onClick={() => execCmd('removeFormat')} />

                <Separator />

                {/* Superscript/Subscript */}
                <FormatButton icon={<Superscript className="w-3.5 h-3.5" />} tooltip="Superscript" onClick={() => execCmd('superscript')} />
                <FormatButton icon={<Subscript className="w-3.5 h-3.5" />} tooltip="Subscript" onClick={() => execCmd('subscript')} />
            </div>

            {/* Find & Replace Bar */}
            {showFindReplace && (
                <div className="h-10 bg-yellow-50 border-b border-yellow-200 flex items-center px-4 gap-2 no-print animate-fadeIn">
                    <Search className="w-4 h-4 text-yellow-600 shrink-0" />
                    <input className="text-sm border border-yellow-300 rounded px-2 py-1 bg-white w-40" placeholder="Find..."
                        value={findText} onChange={e => setFindText(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleFind()} />
                    <input className="text-sm border border-yellow-300 rounded px-2 py-1 bg-white w-40" placeholder="Replace..."
                        value={replaceText} onChange={e => setReplaceText(e.target.value)} />
                    <button onClick={handleFind} className="text-xs font-medium text-yellow-700 hover:text-yellow-900 px-2 py-1 rounded hover:bg-yellow-100">Find</button>
                    <button onClick={handleReplace} className="text-xs font-medium text-yellow-700 hover:text-yellow-900 px-2 py-1 rounded hover:bg-yellow-100">Replace</button>
                    <button onClick={() => setShowFindReplace(false)} className="ml-auto text-yellow-500 hover:text-yellow-700 p-1">✕</button>
                </div>
            )}

            {/* ═══ MAIN AREA ═══ */}
            <div className="flex-1 flex overflow-hidden">
                {/* ═══ LEFT SIDEBAR ═══ */}
                <div className="w-[72px] bg-slate-900 flex flex-col items-center py-3 gap-0.5 shrink-0 no-print">
                    <SidebarBtn icon={<Sparkles className="w-5 h-5" />} label="AI Writer"
                        active={showAI} onClick={() => { setShowAI(!showAI); setShowATS(false); }} color="purple" />
                    <SidebarBtn icon={<PenLine className="w-5 h-5" />} label="Content"
                        onClick={onBackToEditor} color="blue" />
                    <SidebarBtn icon={<LayoutGrid className="w-5 h-5" />} label="Templates"
                        active={showTemplates} onClick={() => setShowTemplates(true)} color="green" />
                    <SidebarBtn icon={<Palette className="w-5 h-5" />} label="Colors"
                        onClick={() => setShowTemplates(true)} color="pink" />

                    <div className="flex-1"></div>

                    {/* Zoom Controls */}
                    <div className="flex flex-col items-center gap-1 border-t border-slate-700 pt-3 w-full px-2">
                        <button onClick={() => setZoom(z => Math.min(z + 10, 150))}
                            className="p-1.5 rounded text-slate-500 hover:text-white hover:bg-slate-700 transition-colors w-full flex justify-center">
                            <ZoomIn className="w-4 h-4" />
                        </button>
                        <span className="text-[10px] text-slate-500 font-medium">{zoom}%</span>
                        <button onClick={() => setZoom(z => Math.max(z - 10, 50))}
                            className="p-1.5 rounded text-slate-500 hover:text-white hover:bg-slate-700 transition-colors w-full flex justify-center">
                            <ZoomOut className="w-4 h-4" />
                        </button>
                        <button onClick={() => setZoom(100)}
                            className="p-1.5 rounded text-slate-500 hover:text-white hover:bg-slate-700 transition-colors w-full flex justify-center" title="Reset Zoom">
                            <RotateCcw className="w-3.5 h-3.5" />
                        </button>
                    </div>
                </div>

                {/* ═══ CENTER — Resume Preview (WHITE BACKGROUND) ═══ */}
                <div ref={containerRef} className="flex-1 overflow-auto bg-gray-100 p-4 sm:p-6 flex justify-center">
                    <div className="flex flex-col items-center">
                        {/* Edit Mode Banner */}
                        {editMode && (
                            <div className="mb-3 flex items-center gap-2 bg-blue-50 text-blue-600 border border-blue-200 px-4 py-2 rounded-xl text-xs font-medium shadow-sm">
                                <MousePointerClick className="w-3.5 h-3.5" /> Click any text on the resume to edit directly • Use toolbar for formatting
                            </div>
                        )}

                        <div ref={previewRef}
                            className="w-full max-w-[210mm] transition-transform duration-200"
                            style={{ transform: `scale(${zoom / 100})`, transformOrigin: 'top center' }}>
                            <div id="resume-preview"
                                className="bg-white shadow-xl rounded-lg overflow-hidden border border-gray-200"
                                style={{ cursor: editMode ? 'text' : 'default' }}>
                                <Preview />
                            </div>
                        </div>

                        {/* Page Navigation */}
                        <div className="mt-4 flex items-center gap-3">
                            <button className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-200 transition-colors">
                                <ChevronLeft className="w-4 h-4" />
                            </button>
                            <div className="flex items-center gap-1.5">
                                <div className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-sm"></div>
                                <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                            </div>
                            <button className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-200 transition-colors">
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* ═══ RIGHT SIDEBAR — Optimizer ═══ */}
                <div className="w-16 bg-white border-l border-gray-200 flex flex-col items-center py-4 gap-3 shrink-0 no-print">
                    {/* ATS Score */}
                    <button onClick={() => { setShowATS(!showATS); setShowAI(false); }}
                        className="group flex flex-col items-center" title="ATS Optimizer">
                        <div className={`w-11 h-11 rounded-xl ${scoreBg} border flex items-center justify-center ${scoreColor} text-sm font-bold
              group-hover:scale-110 transition-transform cursor-pointer shadow-sm`}>
                            {atsResult.score}
                        </div>
                        <span className="text-[9px] text-gray-400 mt-1 font-medium">Optimizer</span>
                    </button>

                    <div className="w-8 h-px bg-gray-200"></div>

                    {/* Quick Edit Toggle */}
                    <button onClick={() => setEditMode(!editMode)}
                        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all shadow-sm
              ${editMode ? 'bg-blue-50 border border-blue-200 text-blue-500' : 'bg-gray-50 border border-gray-200 text-gray-400 hover:text-gray-600'}`}
                        title={editMode ? 'Disable Editing' : 'Enable Editing'}>
                        <PenLine className="w-4 h-4" />
                    </button>
                    <span className="text-[9px] text-gray-400 font-medium -mt-2">{editMode ? 'Edit On' : 'Edit Off'}</span>

                    <div className="w-8 h-px bg-gray-200"></div>

                    {/* Fit to View */}
                    <button onClick={() => setZoom(100)}
                        className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors shadow-sm"
                        title="Fit to View">
                        <Maximize2 className="w-4 h-4" />
                    </button>
                </div>

                {/* ═══ ATS Panel ═══ */}
                {showATS && (
                    <div className="fixed right-0 top-[88px] bottom-0 w-80 bg-white shadow-2xl z-40 overflow-y-auto animate-slideIn no-print border-l border-gray-200">
                        <ATSScore onClose={() => setShowATS(false)} />
                    </div>
                )}

                {/* ═══ AI Panel ═══ */}
                {showAI && (
                    <div className="fixed left-[72px] top-[88px] bottom-0 w-96 bg-white shadow-2xl z-40 overflow-y-auto animate-slideIn no-print border-r border-gray-200">
                        <AIAssistant onClose={() => setShowAI(false)} />
                    </div>
                )}

                {/* ═══ Template Selector ═══ */}
                {showTemplates && (
                    <TemplateSelector onClose={() => setShowTemplates(false)} />
                )}
            </div>
        </div>
    );
}

/* ═══ REUSABLE COMPONENTS ═══ */

function ToolButton({ icon, label, onClick, disabled }) {
    return (
        <button onClick={onClick} disabled={disabled}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            title={label}>
            {icon}
        </button>
    );
}

function FormatButton({ icon, tooltip, onClick }) {
    return (
        <button onClick={onClick}
            className="p-1.5 rounded hover:bg-gray-200 text-gray-600 hover:text-gray-900 transition-colors"
            title={tooltip}>
            {icon}
        </button>
    );
}

function Separator() {
    return <div className="w-px h-5 bg-gray-300 mx-0.5 shrink-0"></div>;
}

function SidebarBtn({ icon, label, active, onClick, color }) {
    const colorMap = {
        purple: active ? 'bg-purple-600 text-white shadow-purple-500/30' : 'text-slate-400 hover:text-purple-300 hover:bg-slate-800',
        blue: active ? 'bg-blue-600 text-white shadow-blue-500/30' : 'text-slate-400 hover:text-blue-300 hover:bg-slate-800',
        green: active ? 'bg-emerald-600 text-white shadow-emerald-500/30' : 'text-slate-400 hover:text-emerald-300 hover:bg-slate-800',
        pink: active ? 'bg-pink-600 text-white shadow-pink-500/30' : 'text-slate-400 hover:text-pink-300 hover:bg-slate-800',
    };

    return (
        <button onClick={onClick}
            className={`w-full flex flex-col items-center gap-1 py-2.5 px-1 rounded-lg transition-all text-center ${active ? 'shadow-lg' : ''} ${colorMap[color] || colorMap.blue}`}>
            {icon}
            <span className="text-[9px] font-medium leading-tight">{label}</span>
        </button>
    );
}
