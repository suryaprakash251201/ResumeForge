import React from 'react';

export default function Compact({ data, settings }) {
    const pi = data.personalInfo || {};
    const accent = settings.accentColor || '#2563EB';
    const fontFamily = settings.fontPairing === 'merriweather' ? 'Merriweather, serif' : settings.fontPairing === 'poppins' ? 'Poppins, sans-serif' : 'Inter, sans-serif';
    const sectionOrder = settings.sectionOrder || [];
    const visible = settings.sectionVisibility || {};

    const Heading = ({ title }) => (
        <div style={{ background: `${accent}10`, padding: '3px 8px', marginBottom: '6px', marginTop: '10px', borderLeft: `3px solid ${accent}` }}>
            <h2 style={{ fontSize: '9.5pt', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: accent, margin: 0 }}>{title}</h2>
        </div>
    );

    const contactItems = [pi.email, pi.phone, pi.dateOfBirth ? `DOB: ${pi.dateOfBirth}` : '', pi.location, pi.linkedin, pi.github, pi.portfolio].filter(Boolean);

    const renderSection = (id) => {
        if (!visible[id]) return null;
        switch (id) {
            case 'summary':
                return data.summary ? (
                    <div key={id}>
                        <Heading title="Summary" />
                        <p style={{ fontSize: '9pt', color: '#4b5563', lineHeight: '1.4', margin: 0 }}>{data.summary}</p>
                    </div>
                ) : null;
            case 'experience':
                return data.experience?.length > 0 ? (
                    <div key={id}>
                        <Heading title="Experience" />
                        {data.experience.map((exp, i) => (
                            <div key={exp.id || i} style={{ marginBottom: '8px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap' }}>
                                    <span style={{ fontSize: '9.5pt', fontWeight: 700 }}>{exp.jobTitle}</span>
                                    <span style={{ fontSize: '8pt', color: '#9ca3af' }}>{exp.startDate}–{exp.current ? 'Present' : exp.endDate}</span>
                                </div>
                                <p style={{ fontSize: '9pt', color: accent, margin: '0 0 3px', fontWeight: 500 }}>{exp.company}{exp.location ? `, ${exp.location}` : ''}</p>
                                <ul style={{ margin: 0, paddingLeft: '14px', fontSize: '9pt', color: '#374151' }}>
                                    {(exp.bullets || []).filter(b => b.trim()).map((b, bi) => (
                                        <li key={bi} style={{ marginBottom: '1px', lineHeight: '1.35' }}>{b}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                ) : null;
            case 'education':
                return data.education?.length > 0 ? (
                    <div key={id}>
                        <Heading title="Education" />
                        {data.education.map((edu, i) => (
                            <div key={edu.id || i} style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', marginBottom: '3px' }}>
                                <span style={{ fontSize: '9pt' }}><span style={{ fontWeight: 600 }}>{edu.degree}</span> — {edu.institution}{edu.gpa ? ` (${edu.gpa})` : ''}</span>
                                <span style={{ fontSize: '8pt', color: '#9ca3af' }}>{edu.startDate}–{edu.endDate}</span>
                            </div>
                        ))}
                    </div>
                ) : null;
            case 'skills':
                return data.skills?.length > 0 ? (
                    <div key={id}>
                        <Heading title="Skills" />
                        <div style={{ fontSize: '9pt' }}>
                            {data.skills.map((cat, i) => (
                                <div key={i} style={{ marginBottom: '2px' }}>
                                    <span style={{ fontWeight: 700, color: '#374151' }}>{cat.category}: </span>
                                    <span style={{ color: '#4b5563' }}>{cat.items.filter(Boolean).join(' · ')}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                ) : null;
            case 'projects':
                return data.projects?.length > 0 ? (
                    <div key={id}>
                        <Heading title="Projects" />
                        {data.projects.map((proj, i) => (
                            <div key={proj.id || i} style={{ marginBottom: '6px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                                    <span style={{ fontSize: '9.5pt', fontWeight: 600 }}>
                                        {proj.name}
                                        {proj.techStack && <span style={{ fontWeight: 400, color: '#6b7280', fontSize: '8.5pt' }}> ({proj.techStack})</span>}
                                    </span>
                                    <span style={{ fontSize: '8pt', color: '#9ca3af' }}>{proj.startDate}–{proj.endDate}</span>
                                </div>
                                {proj.description && <p style={{ fontSize: '9pt', color: '#4b5563', margin: '1px 0 0' }}>{proj.description}</p>}
                            </div>
                        ))}
                    </div>
                ) : null;
            case 'certifications':
                return data.certifications?.length > 0 ? (
                    <div key={id}>
                        <Heading title="Certifications" />
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2px 12px', fontSize: '8.5pt' }}>
                            {data.certifications.map((c, i) => (
                                <span key={i} style={{ color: '#374151' }}>• {c.name}{c.date ? ` (${c.date})` : ''}</span>
                            ))}
                        </div>
                    </div>
                ) : null;
            case 'languages':
                return data.languages?.length > 0 ? (
                    <div key={id}>
                        <Heading title="Languages" />
                        <p style={{ fontSize: '9pt', color: '#374151', margin: 0 }}>
                            {data.languages.map(l => `${l.name} (${l.proficiency})`).join(' · ')}
                        </p>
                    </div>
                ) : null;
            case 'interests':
                return data.interests?.length > 0 ? (
                    <div key={id}>
                        <Heading title="Interests" />
                        <p style={{ fontSize: '9pt', color: '#4b5563', margin: 0 }}>{data.interests.join(' · ')}</p>
                    </div>
                ) : null;
            case 'custom':
                return data.customSections?.length > 0 ? (
                    <div key={id}>
                        {data.customSections.map((sec, si) => (
                            <div key={sec.id || si}>
                                <Heading title={sec.label || 'Additional'} />
                                <ul style={{ margin: 0, paddingLeft: '14px', fontSize: '9pt', color: '#374151' }}>
                                    {(sec.bullets || []).filter(b => b.trim()).map((b, bi) => <li key={bi}>{b}</li>)}
                                </ul>
                            </div>
                        ))}
                    </div>
                ) : null;
            default: return null;
        }
    };

    return (
        <div style={{ fontFamily, color: '#1a1a1a', fontSize: '9pt', lineHeight: '1.35', padding: '20px 24px' }}>
            {/* Compact header */}
            <div style={{ textAlign: 'center', marginBottom: '6px' }}>
                {pi.photo && (
                    <div style={{ width: '56px', height: '56px', borderRadius: '50%', overflow: 'hidden', border: `2px solid ${accent}`, margin: '0 auto 8px' }}>
                        <img src={pi.photo} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                )}
                <h1 style={{ fontSize: '18pt', fontWeight: 800, margin: 0, color: '#111827' }}>{pi.firstName} {pi.lastName}</h1>
                {pi.title && <p style={{ fontSize: '10pt', color: accent, margin: '2px 0 0', fontWeight: 600 }}>{pi.title}</p>}
                <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '6px 12px', marginTop: '6px', fontSize: '8.5pt', color: '#6b7280' }}>
                    {contactItems.map((c, i) => <span key={i}>{c}</span>)}
                </div>
            </div>
            <div style={{ height: '1px', background: '#e5e7eb', margin: '8px 0' }}></div>

            {sectionOrder.map(id => renderSection(id))}
        </div>
    );
}
