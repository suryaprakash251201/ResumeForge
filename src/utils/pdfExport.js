import { saveAs } from 'file-saver';
import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, BorderStyle, TabStopType, TabStopPosition } from 'docx';

export async function exportToPDF(elementId, fileName = 'Resume.pdf') {
    const element = document.getElementById(elementId);
    if (!element) return;

    const html2pdf = (await import('html2pdf.js')).default;

    const opt = {
        margin: 0,
        filename: fileName,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: {
            scale: 2,
            useCORS: true,
            letterRendering: true,
            logging: false,
        },
        jsPDF: {
            unit: 'mm',
            format: 'a4',
            orientation: 'portrait',
        },
        pagebreak: { mode: ['avoid-all', 'css', 'legacy'] },
    };

    await html2pdf().set(opt).from(element).save();
}

export async function exportToDOCX(resumeData, fileName = 'Resume.docx') {
    const pi = resumeData.personalInfo || {};
    const sections = [];

    // Name
    sections.push(
        new Paragraph({
            children: [new TextRun({ text: `${pi.firstName} ${pi.lastName}`, bold: true, size: 36, font: 'Calibri' })],
            alignment: AlignmentType.CENTER,
            spacing: { after: 100 },
        })
    );

    // Title
    if (pi.title) {
        sections.push(
            new Paragraph({
                children: [new TextRun({ text: pi.title, size: 24, color: '555555', font: 'Calibri' })],
                alignment: AlignmentType.CENTER,
                spacing: { after: 100 },
            })
        );
    }

    // Contact
    const contactParts = [pi.email, pi.phone, pi.location, pi.linkedin, pi.github].filter(Boolean);
    if (contactParts.length > 0) {
        sections.push(
            new Paragraph({
                children: [new TextRun({ text: contactParts.join(' | '), size: 18, color: '666666', font: 'Calibri' })],
                alignment: AlignmentType.CENTER,
                spacing: { after: 200 },
            })
        );
    }

    // Summary
    if (resumeData.summary) {
        sections.push(
            new Paragraph({ text: 'PROFESSIONAL SUMMARY', heading: HeadingLevel.HEADING_2, spacing: { before: 200, after: 100 } })
        );
        sections.push(new Paragraph({ children: [new TextRun({ text: resumeData.summary, size: 22, font: 'Calibri' })], spacing: { after: 200 } }));
    }

    // Experience
    if (resumeData.experience && resumeData.experience.length > 0) {
        sections.push(
            new Paragraph({ text: 'WORK EXPERIENCE', heading: HeadingLevel.HEADING_2, spacing: { before: 200, after: 100 } })
        );
        resumeData.experience.forEach(exp => {
            sections.push(
                new Paragraph({
                    children: [
                        new TextRun({ text: exp.jobTitle, bold: true, size: 22, font: 'Calibri' }),
                        new TextRun({ text: ` — ${exp.company}`, size: 22, font: 'Calibri' }),
                    ],
                    spacing: { before: 100 },
                })
            );
            sections.push(
                new Paragraph({
                    children: [new TextRun({ text: `${exp.startDate} – ${exp.current ? 'Present' : exp.endDate}`, size: 20, italics: true, color: '666666', font: 'Calibri' })],
                    spacing: { after: 50 },
                })
            );
            (exp.bullets || []).forEach(bullet => {
                if (bullet.trim()) {
                    sections.push(
                        new Paragraph({
                            children: [new TextRun({ text: bullet, size: 22, font: 'Calibri' })],
                            bullet: { level: 0 },
                            spacing: { after: 30 },
                        })
                    );
                }
            });
        });
    }

    // Education
    if (resumeData.education && resumeData.education.length > 0) {
        sections.push(
            new Paragraph({ text: 'EDUCATION', heading: HeadingLevel.HEADING_2, spacing: { before: 200, after: 100 } })
        );
        resumeData.education.forEach(edu => {
            sections.push(
                new Paragraph({
                    children: [
                        new TextRun({ text: edu.degree, bold: true, size: 22, font: 'Calibri' }),
                        new TextRun({ text: ` — ${edu.institution}`, size: 22, font: 'Calibri' }),
                    ],
                })
            );
            sections.push(
                new Paragraph({
                    children: [new TextRun({ text: `${edu.startDate} – ${edu.endDate}`, size: 20, italics: true, color: '666666', font: 'Calibri' })],
                    spacing: { after: 100 },
                })
            );
        });
    }

    // Skills
    if (resumeData.skills && resumeData.skills.length > 0) {
        sections.push(
            new Paragraph({ text: 'SKILLS', heading: HeadingLevel.HEADING_2, spacing: { before: 200, after: 100 } })
        );
        resumeData.skills.forEach(cat => {
            sections.push(
                new Paragraph({
                    children: [
                        new TextRun({ text: `${cat.category}: `, bold: true, size: 22, font: 'Calibri' }),
                        new TextRun({ text: cat.items.join(', '), size: 22, font: 'Calibri' }),
                    ],
                    spacing: { after: 50 },
                })
            );
        });
    }

    // Projects
    if (resumeData.projects && resumeData.projects.length > 0) {
        sections.push(
            new Paragraph({ text: 'PROJECTS', heading: HeadingLevel.HEADING_2, spacing: { before: 200, after: 100 } })
        );
        resumeData.projects.forEach(proj => {
            sections.push(
                new Paragraph({
                    children: [
                        new TextRun({ text: proj.name, bold: true, size: 22, font: 'Calibri' }),
                        proj.techStack ? new TextRun({ text: ` | ${proj.techStack}`, size: 20, italics: true, font: 'Calibri' }) : new TextRun(''),
                    ],
                })
            );
            if (proj.description) {
                sections.push(
                    new Paragraph({
                        children: [new TextRun({ text: proj.description, size: 22, font: 'Calibri' })],
                        bullet: { level: 0 },
                        spacing: { after: 50 },
                    })
                );
            }
        });
    }

    // Certifications
    if (resumeData.certifications && resumeData.certifications.length > 0) {
        sections.push(
            new Paragraph({ text: 'CERTIFICATIONS', heading: HeadingLevel.HEADING_2, spacing: { before: 200, after: 100 } })
        );
        resumeData.certifications.forEach(cert => {
            sections.push(
                new Paragraph({
                    children: [
                        new TextRun({ text: cert.name, bold: true, size: 22, font: 'Calibri' }),
                        cert.date ? new TextRun({ text: ` (${cert.date})`, size: 20, color: '666666', font: 'Calibri' }) : new TextRun(''),
                    ],
                    spacing: { after: 30 },
                })
            );
        });
    }

    const doc = new Document({
        sections: [{
            properties: {
                page: {
                    margin: { top: 720, right: 720, bottom: 720, left: 720 },
                },
            },
            children: sections,
        }],
    });

    const blob = await Packer.toBlob(doc);
    saveAs(blob, fileName);
}

export function exportToJSON(resumeData) {
    const blob = new Blob([JSON.stringify(resumeData, null, 2)], { type: 'application/json' });
    saveAs(blob, 'resume-data.json');
}

export function importFromJSON(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const data = JSON.parse(e.target.result);
                resolve(data);
            } catch (err) {
                reject(new Error('Invalid JSON file'));
            }
        };
        reader.onerror = () => reject(new Error('Failed to read file'));
        reader.readAsText(file);
    });
}
