import React, { useState } from 'react';
import { useResume } from '../hooks/useResumeStore.jsx';
import { Download, FileText, FileJson, Printer, Loader2 } from 'lucide-react';

export default function ExportButtons({ previewRef }) {
    const { resumeData } = useResume();
    const [exporting, setExporting] = useState(null);

    const pi = resumeData.personalInfo || {};
    const fileName = `${pi.firstName || 'My'}_${pi.lastName || 'Resume'}`.replace(/\s+/g, '_');

    const handlePDF = async () => {
        setExporting('pdf');
        try {
            const { exportToPDF } = await import('../utils/pdfExport.js');
            await exportToPDF('resume-preview', `${fileName}_Resume.pdf`);
        } catch (e) {
            console.error('PDF export failed:', e);
            alert('PDF export failed. Please try again.');
        }
        setExporting(null);
    };

    const handleDOCX = async () => {
        setExporting('docx');
        try {
            const { exportToDOCX } = await import('../utils/pdfExport.js');
            await exportToDOCX(resumeData, `${fileName}_Resume.docx`);
        } catch (e) {
            console.error('DOCX export failed:', e);
            alert('DOCX export failed. Please try again.');
        }
        setExporting(null);
    };

    const handleJSON = async () => {
        const { exportToJSON } = await import('../utils/pdfExport.js');
        exportToJSON(resumeData);
    };

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="flex items-center gap-1">
            <button onClick={handlePDF} disabled={exporting === 'pdf'}
                className="btn-primary text-xs sm:text-sm flex items-center gap-1.5 px-3 sm:px-5 py-2"
                title="Download PDF">
                {exporting === 'pdf' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Download className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">PDF</span>
            </button>
            <button onClick={handleDOCX} disabled={exporting === 'docx'}
                className="btn-ghost text-xs flex items-center gap-1" title="Download DOCX">
                {exporting === 'docx' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <FileText className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">DOCX</span>
            </button>
            <button onClick={handleJSON} className="btn-ghost text-xs flex items-center gap-1 hidden sm:flex" title="Export JSON">
                <FileJson className="w-3.5 h-3.5" /> <span className="hidden lg:inline">JSON</span>
            </button>
            <button onClick={handlePrint} className="btn-ghost text-xs flex items-center gap-1 hidden sm:flex" title="Print">
                <Printer className="w-3.5 h-3.5" />
            </button>
        </div>
    );
}
