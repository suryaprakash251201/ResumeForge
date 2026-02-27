import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Github, Globe, ExternalLink } from 'lucide-react';

export default function Modern({ data, settings }) {
    const pi = data.personalInfo || {};
    const accent = settings.accentColor || '#2563EB';
    const fontFamily = settings.fontPairing === 'merriweather' ? 'Merriweather, serif' : settings.fontPairing === 'poppins' ? 'Poppins, sans-serif' : 'Inter, sans-serif';

    const sectionOrder = settings.sectionOrder || [];
    const visible = settings.sectionVisibility || {};

    const renderSection = (id) => {
        if (!visible[id]) return null;
        switch (id) {
            case 'summary': return data.summary ? <SummaryBlock key={id} data={data} accent={accent} /> : null;
            case 'experience': return data.experience?.length > 0 ? <ExperienceBlock key={id} data={data} accent={accent} /> : null;
            case 'education': return data.education?.length > 0 ? <EducationBlock key={id} data={data} accent={accent} /> : null;
            case 'skills': return data.skills?.length > 0 ? <SkillsBlock key={id} data={data} accent={accent} /> : null;
            case 'projects': return data.projects?.length > 0 ? <ProjectsBlock key={id} data={data} accent={accent} /> : null;
            case 'certifications': return data.certifications?.length > 0 ? <CertificationsBlock key={id} data={data} accent={accent} /> : null;
            case 'languages': return data.languages?.length > 0 ? <LanguagesBlock key={id} data={data} accent={accent} /> : null;
            case 'interests': return data.interests?.length > 0 ? <InterestsBlock key={id} data={data} accent={accent} /> : null;
            case 'custom': return data.customSections?.length > 0 ? <CustomBlock key={id} data={data} accent={accent} /> : null;
            default: return null;
        }
    };

    return (
        <div style={{ fontFamily, color: '#1a1a1a', fontSize: '10.5pt', lineHeight: '1.45' }}>
            {/* Header */}
            <div style={{ background: accent, padding: '28px 32px', color: 'white' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    {pi.photo && (
                        <div style={{ width: '80px', height: '80px', borderRadius: '50%', overflow: 'hidden', border: '3px solid rgba(255,255,255,0.6)', flexShrink: 0 }}>
                            <img src={pi.photo} alt="Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                    )}
                    <div>
                        <h1 style={{ fontSize: '22pt', fontWeight: 700, margin: 0, letterSpacing: '-0.02em' }}>
                            {pi.firstName} {pi.lastName}
                        </h1>
                        {pi.title && <p style={{ fontSize: '12pt', opacity: 0.9, marginTop: '4px', fontWeight: 400 }}>{pi.title}</p>}
                    </div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '12px', fontSize: '9pt', opacity: 0.85 }}>
                    {pi.email && <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>✉ {pi.email}</span>}
                    {pi.phone && <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>☎ {pi.phone}</span>}
                    {pi.dateOfBirth && <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>📅 {pi.dateOfBirth}</span>}
                    {pi.location && <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>📍 {pi.location}</span>}
                    {pi.linkedin && <span>🔗 {pi.linkedin}</span>}
                    {pi.github && <span>💻 {pi.github}</span>}
                    {pi.portfolio && <span>🌐 {pi.portfolio}</span>}
                </div>
            </div>

            {/* Body */}
            <div style={{ padding: '24px 32px' }}>
                {sectionOrder.map(id => renderSection(id))}
            </div>
        </div>
    );
}

function SectionHeading({ title, accent }) {
    return (
        <div style={{ borderBottom: `2px solid ${accent}`, paddingBottom: '4px', marginBottom: '10px', marginTop: '18px' }}>
            <h2 style={{ fontSize: '12pt', fontWeight: 700, color: accent, textTransform: 'uppercase', letterSpacing: '0.05em', margin: 0 }}>{title}</h2>
        </div>
    );
}

function SummaryBlock({ data, accent }) {
    return (
        <div>
            <SectionHeading title="Professional Summary" accent={accent} />
            <p style={{ fontSize: '10.5pt', color: '#374151', lineHeight: '1.5', margin: 0 }}>{data.summary}</p>
        </div>
    );
}

function ExperienceBlock({ data, accent }) {
    return (
        <div>
            <SectionHeading title="Work Experience" accent={accent} />
            {data.experience.map((exp, i) => (
                <div key={exp.id || i} style={{ marginBottom: i < data.experience.length - 1 ? '14px' : 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap' }}>
                        <h3 style={{ fontSize: '11pt', fontWeight: 600, margin: 0 }}>{exp.jobTitle}</h3>
                        <span style={{ fontSize: '9pt', color: '#6b7280' }}>{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                    </div>
                    <p style={{ fontSize: '10pt', color: accent, margin: '1px 0 6px', fontWeight: 500 }}>
                        {exp.company}{exp.location ? ` · ${exp.location}` : ''}
                    </p>
                    <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '10pt', color: '#374151' }}>
                        {(exp.bullets || []).filter(b => b.trim()).map((bullet, bi) => (
                            <li key={bi} style={{ marginBottom: '3px', lineHeight: '1.4' }}>{bullet}</li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
}

function EducationBlock({ data, accent }) {
    return (
        <div>
            <SectionHeading title="Education" accent={accent} />
            {data.education.map((edu, i) => (
                <div key={edu.id || i} style={{ marginBottom: i < data.education.length - 1 ? '8px' : 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap' }}>
                        <h3 style={{ fontSize: '10.5pt', fontWeight: 600, margin: 0 }}>{edu.degree}</h3>
                        <span style={{ fontSize: '9pt', color: '#6b7280' }}>{edu.startDate} – {edu.endDate}</span>
                    </div>
                    <p style={{ fontSize: '10pt', color: '#6b7280', margin: '1px 0 0' }}>
                        {edu.institution}{edu.gpa ? ` | GPA: ${edu.gpa}` : ''}
                    </p>
                </div>
            ))}
        </div>
    );
}

function SkillsBlock({ data, accent }) {
    const mode = data.skillDisplayMode || 'categorized';
    return (
        <div>
            <SectionHeading title="Skills" accent={accent} />
            {mode === 'categorized' ? (
                <div style={{ fontSize: '10pt' }}>
                    {data.skills.map((cat, i) => (
                        <div key={i} style={{ marginBottom: '4px' }}>
                            <span style={{ fontWeight: 600 }}>{cat.category}: </span>
                            <span style={{ color: '#374151' }}>{cat.items.filter(Boolean).join(', ')}</span>
                        </div>
                    ))}
                </div>
            ) : mode === 'tags' ? (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {data.skills.flatMap(c => c.items).filter(Boolean).map((skill, i) => (
                        <span key={i} style={{
                            display: 'inline-block', padding: '3px 10px', background: `${accent}15`,
                            color: accent, borderRadius: '4px', fontSize: '9pt', fontWeight: 500
                        }}>{skill}</span>
                    ))}
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px 16px', fontSize: '10pt' }}>
                    {data.skills.flatMap(c => c.items).filter(Boolean).map((skill, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ flex: 1 }}>{skill}</span>
                            <div style={{ width: '60px', height: '4px', background: '#e5e7eb', borderRadius: '2px' }}>
                                <div style={{ width: `${70 + Math.random() * 30}%`, height: '100%', background: accent, borderRadius: '2px' }}></div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

function ProjectsBlock({ data, accent }) {
    return (
        <div>
            <SectionHeading title="Projects" accent={accent} />
            {data.projects.map((proj, i) => (
                <div key={proj.id || i} style={{ marginBottom: i < data.projects.length - 1 ? '10px' : 0 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap' }}>
                        <h3 style={{ fontSize: '10.5pt', fontWeight: 600, margin: 0 }}>{proj.name}</h3>
                        <span style={{ fontSize: '9pt', color: '#6b7280' }}>{proj.startDate} – {proj.endDate}</span>
                    </div>
                    {proj.techStack && <p style={{ fontSize: '9pt', color: accent, margin: '2px 0', fontWeight: 500 }}>{proj.techStack}</p>}
                    {proj.description && <p style={{ fontSize: '10pt', color: '#374151', margin: '3px 0 0' }}>• {proj.description}</p>}
                    {(proj.githubLink || proj.liveLink) && (
                        <p style={{ fontSize: '9pt', color: '#6b7280', margin: '2px 0 0' }}>
                            {proj.githubLink && <span>GitHub: {proj.githubLink}</span>}
                            {proj.githubLink && proj.liveLink && ' | '}
                            {proj.liveLink && <span>Live: {proj.liveLink}</span>}
                        </p>
                    )}
                </div>
            ))}
        </div>
    );
}

function CertificationsBlock({ data, accent }) {
    return (
        <div>
            <SectionHeading title="Certifications" accent={accent} />
            <div style={{ fontSize: '10pt' }}>
                {data.certifications.map((cert, i) => (
                    <div key={cert.id || i} style={{ marginBottom: '3px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                        <span>
                            <span style={{ fontWeight: 600 }}>{cert.name}</span>
                            {cert.issuer && <span style={{ color: '#6b7280' }}> — {cert.issuer}</span>}
                        </span>
                        {cert.date && <span style={{ fontSize: '9pt', color: '#6b7280' }}>{cert.date}</span>}
                    </div>
                ))}
            </div>
        </div>
    );
}

function LanguagesBlock({ data, accent }) {
    return (
        <div>
            <SectionHeading title="Languages" accent={accent} />
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', fontSize: '10pt' }}>
                {data.languages.map((lang, i) => (
                    <span key={i}>
                        <span style={{ fontWeight: 600 }}>{lang.name}</span>
                        <span style={{ color: '#6b7280' }}> — {lang.proficiency}</span>
                    </span>
                ))}
            </div>
        </div>
    );
}

function InterestsBlock({ data, accent }) {
    return (
        <div>
            <SectionHeading title="Interests" accent={accent} />
            <p style={{ fontSize: '10pt', color: '#374151' }}>{data.interests.join(' • ')}</p>
        </div>
    );
}

function CustomBlock({ data, accent }) {
    return (
        <>
            {data.customSections.map((sec, si) => (
                <div key={sec.id || si}>
                    <SectionHeading title={sec.label || 'Additional'} accent={accent} />
                    <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '10pt', color: '#374151' }}>
                        {(sec.bullets || []).filter(b => b.trim()).map((b, bi) => (
                            <li key={bi} style={{ marginBottom: '3px' }}>{b}</li>
                        ))}
                    </ul>
                </div>
            ))}
        </>
    );
}
