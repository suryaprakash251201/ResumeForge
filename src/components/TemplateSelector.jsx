import React from 'react';
import { useResume } from '../hooks/useResumeStore.jsx';
import { X, Check, Layout, Palette, Type } from 'lucide-react';

const TEMPLATE_PREVIEWS = [
    { id: 'classic', name: 'Classic', desc: 'Traditional two-column, serif fonts', color: 'from-gray-700 to-gray-900' },
    { id: 'modern', name: 'Modern', desc: 'Single column with accent sidebar', color: 'from-blue-500 to-blue-700' },
    { id: 'minimal', name: 'Minimal', desc: 'Ultra-clean, lots of whitespace', color: 'from-gray-400 to-gray-600' },
    { id: 'compact', name: 'Compact', desc: 'Dense, fits more content', color: 'from-indigo-500 to-indigo-700' },
];

export default function TemplateSelector({ onClose }) {
    const { settings, setSettings, COLOR_PRESETS, FONT_PAIRINGS } = useResume();

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 animate-fadeIn p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto">
                <div className="sticky top-0 bg-white p-5 pb-4 border-b border-gray-100 flex items-center justify-between rounded-t-2xl z-10">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2"><Palette className="w-5 h-5 text-primary-600" /> Customize Template</h2>
                        <p className="text-sm text-gray-500 mt-0.5">Choose your layout, colors, and fonts</p>
                    </div>
                    <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="p-5 space-y-8">
                    {/* Templates */}
                    <div>
                        <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2"><Layout className="w-4 h-4" /> Layout Template</h3>
                        <div className="grid grid-cols-2 gap-3">
                            {TEMPLATE_PREVIEWS.map(t => (
                                <button key={t.id} onClick={() => setSettings(prev => ({ ...prev, template: t.id }))}
                                    className={`relative text-left p-4 rounded-xl border-2 transition-all duration-200 hover:shadow-md
                    ${settings.template === t.id ? 'border-primary-500 bg-primary-50 shadow-sm' : 'border-gray-200 hover:border-gray-300'}`}>
                                    <div className={`w-full h-20 rounded-lg bg-gradient-to-br ${t.color} mb-3 flex items-end p-2`}>
                                        <div className="flex gap-1">
                                            <div className="w-4 h-1 bg-white/60 rounded"></div>
                                            <div className="w-6 h-1 bg-white/40 rounded"></div>
                                            <div className="w-3 h-1 bg-white/30 rounded"></div>
                                        </div>
                                    </div>
                                    <h4 className="font-semibold text-sm text-gray-900">{t.name}</h4>
                                    <p className="text-xs text-gray-500 mt-0.5">{t.desc}</p>
                                    {settings.template === t.id && (
                                        <div className="absolute top-2 right-2 w-5 h-5 bg-primary-500 rounded-full flex items-center justify-center">
                                            <Check className="w-3 h-3 text-white" />
                                        </div>
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Colors */}
                    <div>
                        <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2"><Palette className="w-4 h-4" /> Accent Color</h3>
                        <div className="flex gap-3 flex-wrap">
                            {COLOR_PRESETS.map(c => (
                                <button key={c.value} onClick={() => setSettings(prev => ({ ...prev, accentColor: c.value }))}
                                    className={`w-10 h-10 rounded-xl transition-all duration-200 hover:scale-110 shadow-sm
                    ${settings.accentColor === c.value ? 'ring-2 ring-offset-2 ring-gray-400 scale-110' : ''}`}
                                    style={{ backgroundColor: c.value }} title={c.name} />
                            ))}
                        </div>
                    </div>

                    {/* Fonts */}
                    <div>
                        <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2"><Type className="w-4 h-4" /> Font Pairing</h3>
                        <div className="flex gap-3 flex-wrap">
                            {FONT_PAIRINGS.map(f => (
                                <button key={f.id} onClick={() => setSettings(prev => ({ ...prev, fontPairing: f.id }))}
                                    className={`px-5 py-3 rounded-xl border-2 transition-all duration-200
                    ${settings.fontPairing === f.id ? 'border-primary-500 bg-primary-50 shadow-sm' : 'border-gray-200 hover:border-gray-300'}`}>
                                    <span className={`text-lg font-${f.id === 'merriweather' ? 'merriweather' : f.id === 'poppins' ? 'poppins' : 'inter'}`}
                                        style={{ fontFamily: f.heading }}>{f.name}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
