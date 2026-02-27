import React from 'react';

export default function Classic({ data, settings }) {
    const pi = data.personalInfo || {};
    const accent = settings.accentColor || '#2563EB';
    const fontFamily = settings.fontPairing === 'merriweather' ? 'Merriweather, serif' : settings.fontPairing === 'poppins' ? 'Poppins, sans-serif' : 'Inter, sans-serif';
    const sectionOrder = settings.sectionOrder || [];
    const visible = settings.sectionVisibility || {};

    const Heading = ({ title }) => (
        <div style={{ borderBottom: '1.5px solid #1a1a1a', paddingBottom: '3px', marginBottom: '8px', marginTop: '16px' }}>
            <h2 style={{ fontSize: '11pt', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', margin: 0, color: '#1a1a1a' }}>{title}</h2>
        </div>
    );

    const contactItems = [pi.email, pi.phone, pi.dateOfBirth ? `DOB: ${pi.dateOfBirth}` : '', pi.location, pi.linkedin, pi.github, pi.portfolio].filter(Boolean);

    const leftSections = ['skills', 'languages', 'certifications', 'interests'];
    const rightSections = ['summary', 'experience', 'education', 'projects', 'custom'];

    const orderedLeft = sectionOrder.filter(s => leftSections.includes(s) && visible[s]);
    const orderedRight = sectionOrder.filter(s => rightSections.includes(s) && visible[s]);

    const renderSkills = () => {
        if (!data.skills?.length) return null;
        return (
            <div>
                <Heading title="Skills" />
                {data.skills.map((cat, i) => (
                    <div key={i} style={{ marginBottom: '8px' }}>
                        <p style={{ fontWeight: 600, fontSize: '9.5pt', margin: '0 0 3px', color: accent }}>{cat.category}</p>
                        {cat.items.filter(Boolean).map((s, j) => (
                            <p key={j} style={{ fontSize: '9.5pt', margin: '1px 0', color: '#374151' }}>• {s}</p>
                        ))}
                    </div>
                ))}
            </div>
        );
    };

    const renderLanguages = () => {
        if (!data.languages?.length) return null;
        return (
            <div>
                <Heading title="Languages" />
                {data.languages.map((l, i) => (
                    <p key={i} style={{ fontSize: '9.5pt', margin: '2px 0' }}>
                        <span style={{ fontWeight: 600 }}>{l.name}</span><br />
                        <span style={{ color: '#6b7280', fontSize: '9pt' }}>{l.proficiency}</span>
                    </p>
                ))}
            </div>
        );
    };

    const renderCertifications = () => {
        if (!data.certifications?.length) return null;
        return (
            <div>
                <Heading title="Certifications" />
                {data.certifications.map((c, i) => (
                    <p key={i} style={{ fontSize: '9pt', margin: '3px 0', lineHeight: '1.3' }}>
                        <span style={{ fontWeight: 600 }}>{c.name}</span>
                        {c.date && <><br /><span style={{ color: '#6b7280' }}>{c.date}</span></>}
                    </p>
                ))}
            </div>
        );
    };

    const renderInterests = () => {
        if (!data.interests?.length) return null;
        return (
            <div>
                <Heading title="Interests" />
                {data.interests.map((item, i) => (
                    <p key={i} style={{ fontSize: '9.5pt', margin: '2px 0' }}>• {item}</p>
                ))}
            </div>
        );
    };

    const leftRenderers = { skills: renderSkills, languages: renderLanguages, certifications: renderCertifications, interests: renderInterests };

    return (
        <div style={{ fontFamily, color: '#1a1a1a', fontSize: '10.5pt', lineHeight: '1.4' }}>
            {/* Header */}
            <div style={{ padding: '28px 32px 18px', textAlign: 'center', borderBottom: `3px solid ${accent}` }}>
                {pi.photo && (
                    <div style={{ width: '70px', height: '70px', borderRadius: '50%', overflow: 'hidden', border: `3px solid ${accent}`, margin: '0 auto 10px' }}>
                        <img src={pi.photo} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                )}
                <h1 style={{ fontSize: '24pt', fontWeight: 700, margin: 0, letterSpacing: '-0.01em' }}>{pi.firstName} {pi.lastName}</h1>
                {pi.title && <p style={{ fontSize: '11pt', color: '#6b7280', marginTop: '4px' }}>{pi.title}</p>}
                <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '8px 16px', marginTop: '10px', fontSize: '9pt', color: '#4b5563' }}>
                    {contactItems.map((c, i) => <span key={i}>{c}</span>)}
                </div>
            </div>

            {/* Two-column layout */}
            <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', padding: '0' }}>
                {/* Left sidebar */}
                <div style={{ padding: '16px 20px', background: '#f8fafc', borderRight: '1px solid #e5e7eb' }}>
                    {orderedLeft.map(id => (
                        <div key={id}>{leftRenderers[id]?.()}</div>
                    ))}
                </div>

                {/* Right main content */}
                <div style={{ padding: '16px 24px' }}>
                    {orderedRight.map(id => {
                        switch (id) {
                            case 'summary':
                                return data.summary ? (
                                    <div key={id}>
                                        <Heading title="Professional Summary" />
                                        <p style={{ fontSize: '10pt', color: '#374151', lineHeight: '1.5', margin: 0 }}>{data.summary}</p>
                                    </div>
                                ) : null;
                            case 'experience':
                                return data.experience?.length > 0 ? (
                                    <div key={id}>
                                        <Heading title="Work Experience" />
                                        {data.experience.map((exp, i) => (
                                            <div key={exp.id || i} style={{ marginBottom: '12px' }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                                                    <h3 style={{ fontSize: '10.5pt', fontWeight: 700, margin: 0 }}>{exp.jobTitle}</h3>
                                                    <span style={{ fontSize: '9pt', color: '#6b7280' }}>{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                                                </div>
                                                <p style={{ fontSize: '10pt', color: '#6b7280', margin: '1px 0 4px', fontStyle: 'italic' }}>{exp.company}</p>
                                                <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '10pt', color: '#374151' }}>
                                                    {(exp.bullets || []).filter(b => b.trim()).map((b, bi) => (
                                                        <li key={bi} style={{ marginBottom: '2px' }}>{b}</li>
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
                                            <div key={edu.id || i} style={{ marginBottom: '6px' }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                                                    <h3 style={{ fontSize: '10.5pt', fontWeight: 600, margin: 0 }}>{edu.degree}</h3>
                                                    <span style={{ fontSize: '9pt', color: '#6b7280' }}>{edu.startDate} – {edu.endDate}</span>
                                                </div>
                                                <p style={{ fontSize: '10pt', color: '#6b7280', margin: '1px 0 0' }}>{edu.institution}{edu.gpa ? ` | GPA: ${edu.gpa}` : ''}</p>
                                            </div>
                                        ))}
                                    </div>
                                ) : null;
                            case 'projects':
                                return data.projects?.length > 0 ? (
                                    <div key={id}>
                                        <Heading title="Projects" />
                                        {data.projects.map((proj, i) => (
                                            <div key={proj.id || i} style={{ marginBottom: '8px' }}>
                                                <h3 style={{ fontSize: '10.5pt', fontWeight: 600, margin: 0 }}>{proj.name}</h3>
                                                {proj.techStack && <p style={{ fontSize: '9pt', color: accent, margin: '1px 0', fontWeight: 500 }}>{proj.techStack}</p>}
                                                {proj.description && <p style={{ fontSize: '10pt', color: '#374151', margin: '2px 0' }}>{proj.description}</p>}
                                            </div>
                                        ))}
                                    </div>
                                ) : null;
                            case 'custom':
                                return data.customSections?.length > 0 ? (
                                    <div key={id}>
                                        {data.customSections.map((sec, si) => (
                                            <div key={sec.id || si}>
                                                <Heading title={sec.label || 'Additional'} />
                                                <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '10pt' }}>
                                                    {(sec.bullets || []).filter(b => b.trim()).map((b, bi) => <li key={bi} style={{ marginBottom: '2px' }}>{b}</li>)}
                                                </ul>
                                            </div>
                                        ))}
                                    </div>
                                ) : null;
                            default: return null;
                        }
                    })}
                </div>
            </div>
        </div>
    );
}
