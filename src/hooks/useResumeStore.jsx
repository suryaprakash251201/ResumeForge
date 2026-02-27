import React, { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';
import { emptyResumeData, generateId } from '../utils/sampleData';

const ResumeContext = createContext(null);

const DEFAULT_SECTION_ORDER = ['summary', 'experience', 'education', 'skills', 'projects', 'certifications', 'languages', 'interests', 'custom'];
const DEFAULT_SECTION_VISIBILITY = {
    summary: true, experience: true, education: true, skills: true,
    projects: true, certifications: true, languages: true, interests: true, custom: false,
};

const DEFAULT_SETTINGS = {
    template: 'modern',
    accentColor: '#2563EB',
    fontPairing: 'inter',
    sectionOrder: DEFAULT_SECTION_ORDER,
    sectionVisibility: { ...DEFAULT_SECTION_VISIBILITY },
};

const COLOR_PRESETS = [
    { name: 'Blue', value: '#2563EB' },
    { name: 'Green', value: '#059669' },
    { name: 'Purple', value: '#7C3AED' },
    { name: 'Red', value: '#DC2626' },
    { name: 'Orange', value: '#EA580C' },
    { name: 'Dark', value: '#1E293B' },
];

const FONT_PAIRINGS = [
    { id: 'inter', name: 'Inter', heading: 'Inter', body: 'Inter' },
    { id: 'poppins', name: 'Poppins', heading: 'Poppins', body: 'Inter' },
    { id: 'merriweather', name: 'Merriweather', heading: 'Merriweather', body: 'Inter' },
];

function loadFromStorage() {
    try {
        const saved = localStorage.getItem('resumeBuilder_activeSlot');
        const slot = saved || '0';
        const data = localStorage.getItem(`resumeBuilder_data_${slot}`);
        const settings = localStorage.getItem(`resumeBuilder_settings_${slot}`);
        return {
            activeSlot: parseInt(slot),
            resumeData: data ? JSON.parse(data) : { ...emptyResumeData },
            settings: settings ? JSON.parse(settings) : { ...DEFAULT_SETTINGS },
        };
    } catch {
        return {
            activeSlot: 0,
            resumeData: { ...emptyResumeData },
            settings: { ...DEFAULT_SETTINGS },
        };
    }
}

function getSlotNames() {
    const names = [];
    for (let i = 0; i < 3; i++) {
        const data = localStorage.getItem(`resumeBuilder_data_${i}`);
        if (data) {
            try {
                const parsed = JSON.parse(data);
                const name = parsed.personalInfo?.firstName
                    ? `${parsed.personalInfo.firstName} ${parsed.personalInfo.lastName}`.trim()
                    : `Resume ${i + 1}`;
                names.push({ slot: i, name, hasData: true });
            } catch {
                names.push({ slot: i, name: `Resume ${i + 1}`, hasData: false });
            }
        } else {
            names.push({ slot: i, name: `Resume ${i + 1}`, hasData: false });
        }
    }
    return names;
}

export function ResumeProvider({ children }) {
    const initial = loadFromStorage();
    const [resumeData, setResumeData] = useState(initial.resumeData);
    const [settings, setSettings] = useState(initial.settings);
    const [activeSlot, setActiveSlot] = useState(initial.activeSlot);
    const [apiKey, setApiKey] = useState(localStorage.getItem('resumeBuilder_apiKey') || '');

    // Undo/Redo
    const [history, setHistory] = useState([initial.resumeData]);
    const [historyIndex, setHistoryIndex] = useState(0);
    const skipHistoryRef = useRef(false);

    // Auto-save
    useEffect(() => {
        const timer = setInterval(() => {
            try {
                localStorage.setItem('resumeBuilder_activeSlot', String(activeSlot));
                localStorage.setItem(`resumeBuilder_data_${activeSlot}`, JSON.stringify(resumeData));
                localStorage.setItem(`resumeBuilder_settings_${activeSlot}`, JSON.stringify(settings));
                if (apiKey) localStorage.setItem('resumeBuilder_apiKey', apiKey);
            } catch (e) {
                console.warn('Auto-save failed:', e);
            }
        }, 2000);
        return () => clearInterval(timer);
    }, [resumeData, settings, activeSlot, apiKey]);

    // Track history for undo/redo
    const updateResumeData = useCallback((updater) => {
        setResumeData(prev => {
            const next = typeof updater === 'function' ? updater(prev) : updater;
            if (!skipHistoryRef.current) {
                setHistory(h => {
                    const newH = h.slice(0, historyIndex + 1);
                    newH.push(next);
                    if (newH.length > 50) newH.shift();
                    return newH;
                });
                setHistoryIndex(i => Math.min(i + 1, 49));
            }
            skipHistoryRef.current = false;
            return next;
        });
    }, [historyIndex]);

    const undo = useCallback(() => {
        if (historyIndex > 0) {
            skipHistoryRef.current = true;
            const newIndex = historyIndex - 1;
            setHistoryIndex(newIndex);
            setResumeData(history[newIndex]);
        }
    }, [historyIndex, history]);

    const redo = useCallback(() => {
        if (historyIndex < history.length - 1) {
            skipHistoryRef.current = true;
            const newIndex = historyIndex + 1;
            setHistoryIndex(newIndex);
            setResumeData(history[newIndex]);
        }
    }, [historyIndex, history]);

    // Keyboard shortcuts
    useEffect(() => {
        const handler = (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
                e.preventDefault();
                undo();
            }
            if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) {
                e.preventDefault();
                redo();
            }
        };
        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, [undo, redo]);

    const switchSlot = useCallback((slot) => {
        // Save current
        localStorage.setItem(`resumeBuilder_data_${activeSlot}`, JSON.stringify(resumeData));
        localStorage.setItem(`resumeBuilder_settings_${activeSlot}`, JSON.stringify(settings));
        // Load new
        const data = localStorage.getItem(`resumeBuilder_data_${slot}`);
        const sett = localStorage.getItem(`resumeBuilder_settings_${slot}`);
        setResumeData(data ? JSON.parse(data) : { ...emptyResumeData });
        setSettings(sett ? JSON.parse(sett) : { ...DEFAULT_SETTINGS });
        setActiveSlot(slot);
        localStorage.setItem('resumeBuilder_activeSlot', String(slot));
        setHistory([data ? JSON.parse(data) : { ...emptyResumeData }]);
        setHistoryIndex(0);
    }, [activeSlot, resumeData, settings]);

    const clearAll = useCallback(() => {
        setResumeData({ ...emptyResumeData });
        setSettings({ ...DEFAULT_SETTINGS });
        setHistory([{ ...emptyResumeData }]);
        setHistoryIndex(0);
    }, []);

    const value = {
        resumeData,
        setResumeData: updateResumeData,
        settings,
        setSettings,
        activeSlot,
        switchSlot,
        getSlotNames,
        clearAll,
        undo,
        redo,
        canUndo: historyIndex > 0,
        canRedo: historyIndex < history.length - 1,
        apiKey,
        setApiKey,
        COLOR_PRESETS,
        FONT_PAIRINGS,
        generateId,
    };

    return <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>;
}

export function useResume() {
    const ctx = useContext(ResumeContext);
    if (!ctx) throw new Error('useResume must be used within ResumeProvider');
    return ctx;
}

export { DEFAULT_SECTION_ORDER, DEFAULT_SECTION_VISIBILITY, COLOR_PRESETS, FONT_PAIRINGS };
