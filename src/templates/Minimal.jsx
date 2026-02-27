import React from 'react';

export default function Minimal({ data, settings }) {
    const pi = data.personalInfo || {};
    const accent = settings.accentColor || '#2563EB';
    const fontFamily = settings.fontPairing === 'merriweather' ? 'Merriweather, serif' : settings.fontPairing === 'poppins' ? 'Poppins, sans-serif' : 'Inter, sans-serif';
    const sectionOrder = settings.sectionOrder || [];
    const visible = settings.sectionVisibility || {};

    const Heading = ({ title }) => (
        <h2 style={{ fontSize: '10pt', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.15em', color: accent, margin: '20px 0 8px', paddingBottom: '4px' }}>{title}</h2>
    );

    const renderSection = (id) => {
        if (!visible[id]) return null;
        switch (id) {
            case 'summary':
                return data.summary ? (
                    <div key={id}>
                        <Heading title="About" />
                        <p style={{ fontSize: '10pt', color: '#4b5563', lineHeight: '1.6', margin: 0 }}>{data.summary}</p>
                    </div>
                ) : null;
            case 'experience':
                return data.experience?.length > 0 ? (
                    <div key={id}>
                        <Heading title="Experience" />
                        {data.experience.map((exp, i) => (
                            <div key={exp.id || i} style={{ marginBottom: '16px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '8px' }}>
                                    <div>
                                        <h3 style={{ fontSize: '10.5pt', fontWeight: 600, margin: 0, display: 'inline' }}>{exp.jobTitle}</h3>
                                        <span style={{ color: '#9ca3af', margin: '0 6px' }}>·</span>
                                        <span style={{ fontSize: '10pt', color: '#6b7280' }}>{exp.company}</span>
                                    </div>
                                    <span style={{ fontSize: '9pt', color: '#9ca3af', fontWeight: 500 }}>{exp.startDate} — {exp.current ? 'Present' : exp.endDate}</span>
                                </div>
                                <ul style={{ margin: '6px 0 0', paddingLeft: '16px', fontSize: '10pt', color: '#4b5563' }}>
                                    {(exp.bullets || []).filter(b => b.trim()).map((b, bi) => (
                                        <li key={bi} style={{ marginBottom: '3px', lineHeight: '1.4' }}>{b}</li>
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
                            <div key={edu.id || i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', marginBottom: '6px' }}>
                                <div>
                                    <span style={{ fontSize: '10.5pt', fontWeight: 600 }}>{edu.degree}</span>
                                    <span style={{ color: '#9ca3af', margin: '0 6px' }}>·</span>
                                    <span style={{ fontSize: '10pt', color: '#6b7280' }}>{edu.institution}</span>
                                </div>
                                <span style={{ fontSize: '9pt', color: '#9ca3af' }}>{edu.startDate} — {edu.endDate}</span>
                            </div>
                        ))}
                    </div>
                ) : null;
            case 'skills':
                return data.skills?.length > 0 ? (
                    <div key={id}>
                        <Heading title="Skills" />
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                            {data.skills.flatMap(c => c.items).filter(Boolean).map((s, i) => (
                                <span key={i} style={{ fontSize: '9pt', padding: '3px 10px', border: `1px solid ${accent}40`, borderRadius: '20px', color: '#374151' }}>{s}</span>
                            ))}
                        </div>
                    </div>
                ) : null;
            case 'projects':
                return data.projects?.length > 0 ? (
                    <div key={id}>
                        <Heading title="Projects" />
                        {data.projects.map((proj, i) => (
                            <div key={proj.id || i} style={{ marginBottom: '10px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                                    <span style={{ fontSize: '10.5pt', fontWeight: 600 }}>{proj.name}</span>
                                    <span style={{ fontSize: '9pt', color: '#9ca3af' }}>{proj.startDate} — {proj.endDate}</span>
                                </div>
                                {proj.techStack && <p style={{ fontSize: '9pt', color: accent, margin: '2px 0 0', fontWeight: 500 }}>{proj.techStack}</p>}
                                {proj.description && <p style={{ fontSize: '10pt', color: '#4b5563', margin: '3px 0 0' }}>{proj.description}</p>}
                            </div>
                        ))}
                    </div>
                ) : null;
            case 'certifications':
                return data.certifications?.length > 0 ? (
                    <div key={id}>
                        <Heading title="Certifications" />
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px 20px', fontSize: '10pt' }}>
                            {data.certifications.map((c, i) => (
                                <span key={i} style={{ color: '#374151' }}>{c.name}</span>
                            ))}
                        </div>
                    </div>
                ) : null;
            case 'languages':
                return data.languages?.length > 0 ? (
                    <div key={id}>
                        <Heading title="Languages" />
                        <div style={{ display: 'flex', gap: '20px', fontSize: '10pt' }}>
                            {data.languages.map((l, i) => (
                                <span key={i}><span style={{ fontWeight: 600 }}>{l.name}</span> <span style={{ color: '#9ca3af' }}>— {l.proficiency}</span></span>
                            ))}
                        </div>
                    </div>
                ) : null;
            case 'interests':
                return data.interests?.length > 0 ? (
                    <div key={id}>
                        <Heading title="Interests" />
                        <p style={{ fontSize: '10pt', color: '#4b5563' }}>{data.interests.join(' · ')}</p>
                    </div>
                ) : null;
            case 'custom':
                return data.customSections?.length > 0 ? (
                    <div key={id}>
                        {data.customSections.map((sec, si) => (
                            <div key={sec.id || si}>
                                <Heading title={sec.label || 'Additional'} />
                                <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '10pt', color: '#4b5563' }}>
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
        <div style={{ fontFamily, color: '#1a1a1a', fontSize: '10.5pt', lineHeight: '1.45', padding: '36px 40px' }}>
            {/* Header — ultra minimal */}
            <div style={{ marginBottom: '4px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    {pi.photo && (
                        <div style={{ width: '60px', height: '60px', borderRadius: '50%', overflow: 'hidden', border: `2px solid ${accent}40`, flexShrink: 0 }}>
                            <img src={pi.photo} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                    )}
                    <div>
                        <h1 style={{ fontSize: '26pt', fontWeight: 300, margin: 0, letterSpacing: '-0.02em', color: '#111827' }}>
                            {pi.firstName} <span style={{ fontWeight: 700 }}>{pi.lastName}</span>
                        </h1>
                        {pi.title && <p style={{ fontSize: '11pt', color: '#9ca3af', marginTop: '2px', fontWeight: 400 }}>{pi.title}</p>}
                    </div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '10px', fontSize: '9pt', color: '#6b7280' }}>
                    {pi.email && <span>{pi.email}</span>}
                    {pi.phone && <span>{pi.phone}</span>}
                    {pi.dateOfBirth && <span>DOB: {pi.dateOfBirth}</span>}
                    {pi.location && <span>{pi.location}</span>}
                    {pi.linkedin && <span>{pi.linkedin}</span>}
                    {pi.github && <span>{pi.github}</span>}
                </div>
                <div style={{ width: '40px', height: '2px', background: accent, marginTop: '14px' }}></div>
            </div>

            {sectionOrder.map(id => renderSection(id))}
        </div>
    );
}
