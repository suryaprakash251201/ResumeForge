import React from 'react';
import { useResume } from '../hooks/useResumeStore.jsx';
import Classic from '../templates/Classic.jsx';
import Modern from '../templates/Modern.jsx';
import Minimal from '../templates/Minimal.jsx';
import Compact from '../templates/Compact.jsx';

const TEMPLATES = { classic: Classic, modern: Modern, minimal: Minimal, compact: Compact };

export default function Preview() {
    const { resumeData, settings } = useResume();
    const Template = TEMPLATES[settings.template] || Modern;

    return (
        <div id="resume-preview" className="resume-page shadow-xl rounded-lg overflow-hidden">
            <Template data={resumeData} settings={settings} />
        </div>
    );
}
