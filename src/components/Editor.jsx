import React, { useState, useCallback } from 'react';
import { useResume } from '../hooks/useResumeStore.jsx';
import SectionCard from './SectionCard.jsx';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { Plus, Minus, GripVertical, Eye, EyeOff, Briefcase, GraduationCap, Award, Globe, Heart, Code, User, AlignLeft, Wrench, FolderPlus, AlertCircle, Camera, ImagePlus, Trash2, CalendarDays } from 'lucide-react';

const SECTION_LABELS = {
    summary: { label: 'Professional Summary', icon: <AlignLeft className="w-4 h-4" /> },
    experience: { label: 'Work Experience', icon: <Briefcase className="w-4 h-4" /> },
    education: { label: 'Education', icon: <GraduationCap className="w-4 h-4" /> },
    skills: { label: 'Skills', icon: <Wrench className="w-4 h-4" /> },
    projects: { label: 'Projects', icon: <Code className="w-4 h-4" /> },
    certifications: { label: 'Certifications', icon: <Award className="w-4 h-4" /> },
    languages: { label: 'Languages', icon: <Globe className="w-4 h-4" /> },
    interests: { label: 'Interests & Hobbies', icon: <Heart className="w-4 h-4" /> },
    custom: { label: 'Custom Section', icon: <FolderPlus className="w-4 h-4" /> },
};

const ACTION_VERBS_LIST = ['Led', 'Built', 'Designed', 'Managed', 'Developed', 'Implemented', 'Improved', 'Reduced', 'Increased', 'Created', 'Configured', 'Deployed', 'Automated', 'Resolved', 'Maintained', 'Delivered', 'Streamlined', 'Optimized', 'Collaborated', 'Achieved', 'Analyzed', 'Architected', 'Coordinated', 'Documented', 'Engineered', 'Established', 'Executed', 'Facilitated', 'Generated', 'Integrated', 'Launched', 'Mentored', 'Migrated', 'Monitored', 'Orchestrated', 'Performed', 'Pioneered', 'Provided', 'Scaled', 'Secured', 'Spearheaded', 'Supervised', 'Trained', 'Transformed', 'Troubleshot', 'Upgraded'];

export default function Editor() {
    const { resumeData, setResumeData, settings, setSettings } = useResume();

    const sensors = useSensors(
        useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
        useSensor(KeyboardSensor)
    );

    const handleDragEnd = (event) => {
        const { active, over } = event;
        if (active.id !== over?.id) {
            const oldIndex = settings.sectionOrder.indexOf(active.id);
            const newIndex = settings.sectionOrder.indexOf(over.id);
            setSettings(prev => ({
                ...prev,
                sectionOrder: arrayMove(prev.sectionOrder, oldIndex, newIndex),
            }));
        }
    };

    const toggleSection = (section) => {
        setSettings(prev => ({
            ...prev,
            sectionVisibility: { ...prev.sectionVisibility, [section]: !prev.sectionVisibility[section] },
        }));
    };

    const updatePersonalInfo = (field, value) => {
        setResumeData(prev => ({
            ...prev,
            personalInfo: { ...prev.personalInfo, [field]: value },
        }));
    };

    const isValidEmail = (email) => !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    const isValidPhone = (phone) => !phone || /^\+?[\d\s\-()]{7,20}$/.test(phone);

    return (
        <div className="p-4 sm:p-5 space-y-4">
            {/* Personal Info - Always visible */}
            <div className="card animate-fadeIn">
                <div className="flex items-center gap-2 mb-4">
                    <User className="w-5 h-5 text-primary-600" />
                    <h2 className="section-title">Personal Information</h2>
                </div>

                {/* Profile Photo Upload */}
                <div className="flex items-start gap-5 mb-5">
                    <div className="shrink-0">
                        <div className="relative group">
                            {resumeData.personalInfo.photo ? (
                                <div className="w-24 h-24 rounded-xl overflow-hidden border-2 border-gray-200 shadow-sm">
                                    <img src={resumeData.personalInfo.photo} alt="Profile" className="w-full h-full object-cover" />
                                </div>
                            ) : (
                                <div className="w-24 h-24 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 flex flex-col items-center justify-center text-gray-400">
                                    <Camera className="w-6 h-6 mb-1" />
                                    <span className="text-[10px] font-medium">Add Photo</span>
                                </div>
                            )}
                            <label className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                                <ImagePlus className="w-6 h-6 text-white" />
                                <input type="file" accept="image/*" className="hidden" onChange={(e) => {
                                    const file = e.target.files[0];
                                    if (file) {
                                        if (file.size > 2 * 1024 * 1024) {
                                            alert('Photo must be under 2MB');
                                            return;
                                        }
                                        const reader = new FileReader();
                                        reader.onloadend = () => {
                                            updatePersonalInfo('photo', reader.result);
                                        };
                                        reader.readAsDataURL(file);
                                    }
                                }} />
                            </label>
                        </div>
                        {resumeData.personalInfo.photo && (
                            <button onClick={() => updatePersonalInfo('photo', '')}
                                className="mt-1.5 w-full flex items-center justify-center gap-1 text-xs text-red-400 hover:text-red-600 transition-colors">
                                <Trash2 className="w-3 h-3" /> Remove
                            </button>
                        )}
                    </div>
                    <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="label">First Name *</label>
                            <input className="input-field" placeholder="John" value={resumeData.personalInfo.firstName}
                                onChange={e => updatePersonalInfo('firstName', e.target.value)} />
                        </div>
                        <div>
                            <label className="label">Last Name *</label>
                            <input className="input-field" placeholder="Doe" value={resumeData.personalInfo.lastName}
                                onChange={e => updatePersonalInfo('lastName', e.target.value)} />
                        </div>
                        <div className="sm:col-span-2">
                            <label className="label">Professional Title</label>
                            <input className="input-field" placeholder="Software Engineer" value={resumeData.personalInfo.title}
                                onChange={e => updatePersonalInfo('title', e.target.value)} />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                        <label className="label">Email *</label>
                        <input className={`input-field ${!isValidEmail(resumeData.personalInfo.email) ? 'border-red-300 ring-red-200' : ''}`}
                            type="email" placeholder="john@example.com" value={resumeData.personalInfo.email}
                            onChange={e => updatePersonalInfo('email', e.target.value)} />
                        {!isValidEmail(resumeData.personalInfo.email) && (
                            <p className="text-xs text-red-500 mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> Invalid email format</p>
                        )}
                    </div>
                    <div>
                        <label className="label">Phone</label>
                        <input className={`input-field ${!isValidPhone(resumeData.personalInfo.phone) ? 'border-red-300 ring-red-200' : ''}`}
                            type="tel" placeholder="+1 (555) 123-4567" value={resumeData.personalInfo.phone}
                            onChange={e => updatePersonalInfo('phone', e.target.value)} />
                        {!isValidPhone(resumeData.personalInfo.phone) && (
                            <p className="text-xs text-red-500 mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3" /> Invalid phone format</p>
                        )}
                    </div>
                    <div>
                        <label className="label flex items-center gap-1"><CalendarDays className="w-3.5 h-3.5" /> Date of Birth</label>
                        <input className="input-field" placeholder="DD/MM/YYYY" value={resumeData.personalInfo.dateOfBirth || ''}
                            onChange={e => updatePersonalInfo('dateOfBirth', e.target.value)} />
                    </div>
                    <div>
                        <label className="label">Location</label>
                        <input className="input-field" placeholder="City, Country" value={resumeData.personalInfo.location}
                            onChange={e => updatePersonalInfo('location', e.target.value)} />
                    </div>
                    <div>
                        <label className="label">LinkedIn</label>
                        <input className="input-field" placeholder="linkedin.com/in/johndoe" value={resumeData.personalInfo.linkedin}
                            onChange={e => updatePersonalInfo('linkedin', e.target.value)} />
                    </div>
                    <div>
                        <label className="label">GitHub</label>
                        <input className="input-field" placeholder="github.com/johndoe" value={resumeData.personalInfo.github}
                            onChange={e => updatePersonalInfo('github', e.target.value)} />
                    </div>
                    <div>
                        <label className="label">Portfolio</label>
                        <input className="input-field" placeholder="johndoe.dev" value={resumeData.personalInfo.portfolio}
                            onChange={e => updatePersonalInfo('portfolio', e.target.value)} />
                    </div>
                </div>
            </div>

            {/* Draggable Sections */}
            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                <SortableContext items={settings.sectionOrder} strategy={verticalListSortingStrategy}>
                    {settings.sectionOrder.map(sectionId => (
                        <SectionCard
                            key={sectionId}
                            id={sectionId}
                            label={SECTION_LABELS[sectionId]?.label || sectionId}
                            icon={SECTION_LABELS[sectionId]?.icon}
                            visible={settings.sectionVisibility[sectionId]}
                            onToggle={() => toggleSection(sectionId)}
                        >
                            {settings.sectionVisibility[sectionId] && (
                                <SectionContent sectionId={sectionId} />
                            )}
                        </SectionCard>
                    ))}
                </SortableContext>
            </DndContext>
        </div>
    );
}

function SectionContent({ sectionId }) {
    switch (sectionId) {
        case 'summary': return <SummarySection />;
        case 'experience': return <ExperienceSection />;
        case 'education': return <EducationSection />;
        case 'skills': return <SkillsSection />;
        case 'projects': return <ProjectsSection />;
        case 'certifications': return <CertificationsSection />;
        case 'languages': return <LanguagesSection />;
        case 'interests': return <InterestsSection />;
        case 'custom': return <CustomSection />;
        default: return null;
    }
}

function SummarySection() {
    const { resumeData, setResumeData } = useResume();
    const charCount = (resumeData.summary || '').length;
    const sentences = (resumeData.summary || '').split(/[.!?]+/).filter(s => s.trim()).length;
    return (
        <div>
            <textarea className="input-field min-h-[100px] resize-y" placeholder="Write a professional summary (3-4 sentences recommended)..."
                value={resumeData.summary || ''} maxLength={500}
                onChange={e => setResumeData(prev => ({ ...prev, summary: e.target.value }))} />
            <div className="flex justify-between mt-1.5">
                <span className={`text-xs ${sentences < 3 ? 'text-amber-500' : 'text-gray-400'}`}>
                    {sentences < 3 ? `⚠ ${sentences}/3 sentences (minimum 3)` : `✓ ${sentences} sentences`}
                </span>
                <span className={`text-xs ${charCount > 450 ? 'text-amber-500' : 'text-gray-400'}`}>{charCount}/500</span>
            </div>
        </div>
    );
}

function ExperienceSection() {
    const { resumeData, setResumeData, generateId } = useResume();
    const experiences = resumeData.experience || [];

    const addExperience = () => {
        setResumeData(prev => ({
            ...prev,
            experience: [...(prev.experience || []), { id: generateId('exp'), jobTitle: '', company: '', location: '', startDate: '', endDate: '', current: false, bullets: [''] }],
        }));
    };

    const updateExp = (index, field, value) => {
        setResumeData(prev => {
            const updated = [...prev.experience];
            updated[index] = { ...updated[index], [field]: value };
            return { ...prev, experience: updated };
        });
    };

    const removeExp = (index) => {
        setResumeData(prev => ({
            ...prev,
            experience: prev.experience.filter((_, i) => i !== index),
        }));
    };

    const addBullet = (expIndex) => {
        setResumeData(prev => {
            const updated = [...prev.experience];
            updated[expIndex] = { ...updated[expIndex], bullets: [...updated[expIndex].bullets, ''] };
            return { ...prev, experience: updated };
        });
    };

    const updateBullet = (expIndex, bulletIndex, value) => {
        setResumeData(prev => {
            const updated = [...prev.experience];
            const bullets = [...updated[expIndex].bullets];
            bullets[bulletIndex] = value;
            updated[expIndex] = { ...updated[expIndex], bullets };
            return { ...prev, experience: updated };
        });
    };

    const removeBullet = (expIndex, bulletIndex) => {
        setResumeData(prev => {
            const updated = [...prev.experience];
            updated[expIndex] = { ...updated[expIndex], bullets: updated[expIndex].bullets.filter((_, i) => i !== bulletIndex) };
            return { ...prev, experience: updated };
        });
    };

    const bulletStartsWithVerb = (bullet) => {
        if (!bullet.trim()) return true;
        const firstWord = bullet.trim().split(/\s+/)[0];
        return ACTION_VERBS_LIST.some(v => v.toLowerCase() === firstWord.toLowerCase());
    };

    return (
        <div className="space-y-4">
            {experiences.map((exp, i) => (
                <div key={exp.id} className="border border-gray-100 rounded-lg p-4 bg-gray-50/50 space-y-3">
                    <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">Experience #{i + 1}</span>
                        <button onClick={() => removeExp(i)} className="text-red-400 hover:text-red-600 p-1 rounded transition-colors">
                            <Minus className="w-4 h-4" />
                        </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="label">Job Title *</label>
                            <input className="input-field" placeholder="Software Engineer" value={exp.jobTitle} onChange={e => updateExp(i, 'jobTitle', e.target.value)} />
                        </div>
                        <div>
                            <label className="label">Company *</label>
                            <input className="input-field" placeholder="Google" value={exp.company} onChange={e => updateExp(i, 'company', e.target.value)} />
                        </div>
                        <div>
                            <label className="label">Start Date</label>
                            <input className="input-field" placeholder="MM/YYYY" value={exp.startDate} onChange={e => updateExp(i, 'startDate', e.target.value)} />
                        </div>
                        <div>
                            <label className="label">End Date</label>
                            <div className="flex items-center gap-2">
                                <input className="input-field flex-1" placeholder="MM/YYYY" value={exp.current ? 'Present' : exp.endDate}
                                    disabled={exp.current} onChange={e => updateExp(i, 'endDate', e.target.value)} />
                                <label className="flex items-center gap-1 text-xs text-gray-500 whitespace-nowrap cursor-pointer">
                                    <input type="checkbox" checked={exp.current} onChange={e => updateExp(i, 'current', e.target.checked)}
                                        className="w-3.5 h-3.5 rounded text-primary-600 focus:ring-primary-500" /> Current
                                </label>
                            </div>
                        </div>
                        <div className="sm:col-span-2">
                            <label className="label">Location</label>
                            <input className="input-field" placeholder="City, Country" value={exp.location || ''} onChange={e => updateExp(i, 'location', e.target.value)} />
                        </div>
                    </div>
                    <div>
                        <label className="label">Key Achievements / Responsibilities</label>
                        {(exp.bullets || []).map((bullet, bi) => (
                            <div key={bi} className="flex items-start gap-2 mb-2">
                                <span className="text-gray-300 mt-2.5 text-sm">•</span>
                                <div className="flex-1">
                                    <input className={`input-field text-sm ${!bulletStartsWithVerb(bullet) ? 'border-amber-300' : ''}`}
                                        placeholder="Led a team of 5 engineers to deliver..." value={bullet} maxLength={150}
                                        onChange={e => updateBullet(i, bi, e.target.value)} />
                                    <div className="flex justify-between mt-0.5">
                                        {!bulletStartsWithVerb(bullet) && bullet.trim() && (
                                            <span className="text-xs text-amber-500">⚠ Start with an action verb (Led, Built, Improved...)</span>
                                        )}
                                        <span className="text-xs text-gray-400 ml-auto">{bullet.length}/150</span>
                                    </div>
                                </div>
                                <button onClick={() => removeBullet(i, bi)} className="text-red-400 hover:text-red-600 mt-2 p-0.5 transition-colors">
                                    <Minus className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        ))}
                        <button onClick={() => addBullet(i)} className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1 mt-1">
                            <Plus className="w-3.5 h-3.5" /> Add Bullet
                        </button>
                    </div>
                </div>
            ))}
            <button onClick={addExperience} className="w-full py-3 border-2 border-dashed border-gray-200 rounded-lg text-sm text-gray-500 hover:border-primary-300 hover:text-primary-600 hover:bg-primary-50/50 transition-all flex items-center justify-center gap-2">
                <Plus className="w-4 h-4" /> Add Experience
            </button>
        </div>
    );
}

function EducationSection() {
    const { resumeData, setResumeData, generateId } = useResume();
    const items = resumeData.education || [];

    const addItem = () => {
        setResumeData(prev => ({
            ...prev,
            education: [...(prev.education || []), { id: generateId('edu'), degree: '', institution: '', location: '', startDate: '', endDate: '', gpa: '' }],
        }));
    };

    const updateItem = (index, field, value) => {
        setResumeData(prev => {
            const updated = [...prev.education];
            updated[index] = { ...updated[index], [field]: value };
            return { ...prev, education: updated };
        });
    };

    const removeItem = (index) => {
        setResumeData(prev => ({ ...prev, education: prev.education.filter((_, i) => i !== index) }));
    };

    return (
        <div className="space-y-4">
            {items.map((item, i) => (
                <div key={item.id} className="border border-gray-100 rounded-lg p-4 bg-gray-50/50 space-y-3">
                    <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">Education #{i + 1}</span>
                        <button onClick={() => removeItem(i)} className="text-red-400 hover:text-red-600 p-1 rounded transition-colors"><Minus className="w-4 h-4" /></button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="sm:col-span-2">
                            <label className="label">Degree / Program *</label>
                            <input className="input-field" placeholder="B.S. Computer Science" value={item.degree} onChange={e => updateItem(i, 'degree', e.target.value)} />
                        </div>
                        <div className="sm:col-span-2">
                            <label className="label">Institution *</label>
                            <input className="input-field" placeholder="MIT" value={item.institution} onChange={e => updateItem(i, 'institution', e.target.value)} />
                        </div>
                        <div><label className="label">Start Year</label><input className="input-field" placeholder="2019" value={item.startDate} onChange={e => updateItem(i, 'startDate', e.target.value)} /></div>
                        <div><label className="label">End Year</label><input className="input-field" placeholder="2023" value={item.endDate} onChange={e => updateItem(i, 'endDate', e.target.value)} /></div>
                        <div><label className="label">GPA (optional)</label><input className="input-field" placeholder="3.8/4.0" value={item.gpa} onChange={e => updateItem(i, 'gpa', e.target.value)} /></div>
                        <div><label className="label">Location</label><input className="input-field" placeholder="Cambridge, MA" value={item.location} onChange={e => updateItem(i, 'location', e.target.value)} /></div>
                    </div>
                </div>
            ))}
            <button onClick={addItem} className="w-full py-3 border-2 border-dashed border-gray-200 rounded-lg text-sm text-gray-500 hover:border-primary-300 hover:text-primary-600 hover:bg-primary-50/50 transition-all flex items-center justify-center gap-2">
                <Plus className="w-4 h-4" /> Add Education
            </button>
        </div>
    );
}

function SkillsSection() {
    const { resumeData, setResumeData } = useResume();
    const skills = resumeData.skills || [];
    const displayMode = resumeData.skillDisplayMode || 'categorized';

    const addCategory = () => {
        setResumeData(prev => ({
            ...prev,
            skills: [...(prev.skills || []), { category: '', items: [''] }],
        }));
    };

    const updateCategory = (index, value) => {
        setResumeData(prev => {
            const updated = [...prev.skills];
            updated[index] = { ...updated[index], category: value };
            return { ...prev, skills: updated };
        });
    };

    const removeCategory = (index) => {
        setResumeData(prev => ({ ...prev, skills: prev.skills.filter((_, i) => i !== index) }));
    };

    const addSkill = (catIndex) => {
        setResumeData(prev => {
            const updated = [...prev.skills];
            updated[catIndex] = { ...updated[catIndex], items: [...updated[catIndex].items, ''] };
            return { ...prev, skills: updated };
        });
    };

    const updateSkill = (catIndex, skillIndex, value) => {
        setResumeData(prev => {
            const updated = [...prev.skills];
            const items = [...updated[catIndex].items];
            items[skillIndex] = value;
            updated[catIndex] = { ...updated[catIndex], items };
            return { ...prev, skills: updated };
        });
    };

    const removeSkill = (catIndex, skillIndex) => {
        setResumeData(prev => {
            const updated = [...prev.skills];
            updated[catIndex] = { ...updated[catIndex], items: updated[catIndex].items.filter((_, i) => i !== skillIndex) };
            return { ...prev, skills: updated };
        });
    };

    return (
        <div className="space-y-3">
            <div className="flex gap-2 mb-3">
                {['categorized', 'tags', 'progress'].map(mode => (
                    <button key={mode} onClick={() => setResumeData(prev => ({ ...prev, skillDisplayMode: mode }))}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all
              ${displayMode === mode ? 'bg-primary-100 text-primary-700 shadow-sm' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>
                        {mode === 'categorized' ? 'Categorized' : mode === 'tags' ? 'Tag Cloud' : 'Progress Bars'}
                    </button>
                ))}
            </div>
            {skills.map((cat, ci) => (
                <div key={ci} className="border border-gray-100 rounded-lg p-3 bg-gray-50/50">
                    <div className="flex items-center gap-2 mb-2">
                        <input className="input-field flex-1 text-sm font-medium" placeholder="Category name (e.g. Frontend)"
                            value={cat.category} onChange={e => updateCategory(ci, e.target.value)} />
                        <button onClick={() => removeCategory(ci)} className="text-red-400 hover:text-red-600 p-1 transition-colors"><Minus className="w-4 h-4" /></button>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-2">
                        {cat.items.map((skill, si) => (
                            <div key={si} className="flex items-center gap-1 bg-white border border-gray-200 rounded-lg px-2 py-1">
                                <input className="border-0 bg-transparent text-sm focus:outline-none w-24" placeholder="Skill"
                                    value={skill} onChange={e => updateSkill(ci, si, e.target.value)} />
                                <button onClick={() => removeSkill(ci, si)} className="text-gray-300 hover:text-red-500 transition-colors"><Minus className="w-3 h-3" /></button>
                            </div>
                        ))}
                        <button onClick={() => addSkill(ci)} className="text-primary-500 hover:text-primary-600 text-xs font-medium flex items-center gap-0.5 px-2 py-1 rounded-lg hover:bg-primary-50 transition-colors">
                            <Plus className="w-3 h-3" /> Add
                        </button>
                    </div>
                </div>
            ))}
            <button onClick={addCategory} className="w-full py-3 border-2 border-dashed border-gray-200 rounded-lg text-sm text-gray-500 hover:border-primary-300 hover:text-primary-600 hover:bg-primary-50/50 transition-all flex items-center justify-center gap-2">
                <Plus className="w-4 h-4" /> Add Skill Category
            </button>
        </div>
    );
}

function ProjectsSection() {
    const { resumeData, setResumeData, generateId } = useResume();
    const items = resumeData.projects || [];

    const addItem = () => {
        setResumeData(prev => ({
            ...prev,
            projects: [...(prev.projects || []), { id: generateId('proj'), name: '', techStack: '', startDate: '', endDate: '', description: '', githubLink: '', liveLink: '' }],
        }));
    };

    const updateItem = (index, field, value) => {
        setResumeData(prev => {
            const updated = [...prev.projects];
            updated[index] = { ...updated[index], [field]: value };
            return { ...prev, projects: updated };
        });
    };

    const removeItem = (index) => {
        setResumeData(prev => ({ ...prev, projects: prev.projects.filter((_, i) => i !== index) }));
    };

    return (
        <div className="space-y-4">
            {items.map((item, i) => (
                <div key={item.id} className="border border-gray-100 rounded-lg p-4 bg-gray-50/50 space-y-3">
                    <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">Project #{i + 1}</span>
                        <button onClick={() => removeItem(i)} className="text-red-400 hover:text-red-600 p-1 transition-colors"><Minus className="w-4 h-4" /></button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="sm:col-span-2">
                            <label className="label">Project Name *</label>
                            <input className="input-field" placeholder="My Awesome Project" value={item.name} onChange={e => updateItem(i, 'name', e.target.value)} />
                        </div>
                        <div className="sm:col-span-2">
                            <label className="label">Tech Stack *</label>
                            <input className="input-field" placeholder="React, Node.js, MongoDB" value={item.techStack} onChange={e => updateItem(i, 'techStack', e.target.value)} />
                            {!item.techStack && <p className="text-xs text-amber-500 mt-1">⚠ Tech stack is required</p>}
                        </div>
                        <div><label className="label">Start Date</label><input className="input-field" placeholder="MM/YYYY" value={item.startDate} onChange={e => updateItem(i, 'startDate', e.target.value)} /></div>
                        <div><label className="label">End Date</label><input className="input-field" placeholder="MM/YYYY or Present" value={item.endDate} onChange={e => updateItem(i, 'endDate', e.target.value)} /></div>
                        <div className="sm:col-span-2">
                            <label className="label">Description</label>
                            <textarea className="input-field min-h-[60px] resize-y text-sm" placeholder="Brief description of the project..." value={item.description}
                                maxLength={200} onChange={e => updateItem(i, 'description', e.target.value)} />
                            <span className="text-xs text-gray-400 float-right">{(item.description || '').length}/200</span>
                        </div>
                        <div><label className="label">GitHub Link</label><input className="input-field text-sm" placeholder="github.com/..." value={item.githubLink} onChange={e => updateItem(i, 'githubLink', e.target.value)} /></div>
                        <div><label className="label">Live Link</label><input className="input-field text-sm" placeholder="myproject.com" value={item.liveLink} onChange={e => updateItem(i, 'liveLink', e.target.value)} /></div>
                    </div>
                </div>
            ))}
            <button onClick={addItem} className="w-full py-3 border-2 border-dashed border-gray-200 rounded-lg text-sm text-gray-500 hover:border-primary-300 hover:text-primary-600 hover:bg-primary-50/50 transition-all flex items-center justify-center gap-2">
                <Plus className="w-4 h-4" /> Add Project
            </button>
        </div>
    );
}

function CertificationsSection() {
    const { resumeData, setResumeData, generateId } = useResume();
    const items = resumeData.certifications || [];

    const addItem = () => {
        setResumeData(prev => ({
            ...prev,
            certifications: [...(prev.certifications || []), { id: generateId('cert'), name: '', issuer: '', date: '', credentialId: '' }],
        }));
    };

    const updateItem = (index, field, value) => {
        setResumeData(prev => {
            const updated = [...prev.certifications];
            updated[index] = { ...updated[index], [field]: value };
            return { ...prev, certifications: updated };
        });
    };

    const removeItem = (index) => {
        setResumeData(prev => ({ ...prev, certifications: prev.certifications.filter((_, i) => i !== index) }));
    };

    return (
        <div className="space-y-3">
            {items.map((item, i) => (
                <div key={item.id} className="flex gap-2 items-start border border-gray-100 rounded-lg p-3 bg-gray-50/50">
                    <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <input className="input-field text-sm" placeholder="Certification name" value={item.name} onChange={e => updateItem(i, 'name', e.target.value)} />
                        <input className="input-field text-sm" placeholder="Issuing organization" value={item.issuer} onChange={e => updateItem(i, 'issuer', e.target.value)} />
                        <input className="input-field text-sm" placeholder="Date" value={item.date} onChange={e => updateItem(i, 'date', e.target.value)} />
                        <input className="input-field text-sm" placeholder="Credential ID (optional)" value={item.credentialId} onChange={e => updateItem(i, 'credentialId', e.target.value)} />
                    </div>
                    <button onClick={() => removeItem(i)} className="text-red-400 hover:text-red-600 p-1 mt-1 transition-colors"><Minus className="w-4 h-4" /></button>
                </div>
            ))}
            <button onClick={addItem} className="w-full py-3 border-2 border-dashed border-gray-200 rounded-lg text-sm text-gray-500 hover:border-primary-300 hover:text-primary-600 hover:bg-primary-50/50 transition-all flex items-center justify-center gap-2">
                <Plus className="w-4 h-4" /> Add Certification
            </button>
        </div>
    );
}

function LanguagesSection() {
    const { resumeData, setResumeData } = useResume();
    const items = resumeData.languages || [];
    const proficiencyLevels = ['Native', 'Fluent', 'Professional', 'Basic'];

    const addItem = () => {
        setResumeData(prev => ({
            ...prev,
            languages: [...(prev.languages || []), { name: '', proficiency: 'Professional' }],
        }));
    };

    const updateItem = (index, field, value) => {
        setResumeData(prev => {
            const updated = [...prev.languages];
            updated[index] = { ...updated[index], [field]: value };
            return { ...prev, languages: updated };
        });
    };

    const removeItem = (index) => {
        setResumeData(prev => ({ ...prev, languages: prev.languages.filter((_, i) => i !== index) }));
    };

    return (
        <div className="space-y-3">
            {items.map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                    <input className="input-field flex-1 text-sm" placeholder="Language" value={item.name} onChange={e => updateItem(i, 'name', e.target.value)} />
                    <select className="input-field w-36 text-sm" value={item.proficiency} onChange={e => updateItem(i, 'proficiency', e.target.value)}>
                        {proficiencyLevels.map(level => <option key={level} value={level}>{level}</option>)}
                    </select>
                    <button onClick={() => removeItem(i)} className="text-red-400 hover:text-red-600 p-1 transition-colors"><Minus className="w-4 h-4" /></button>
                </div>
            ))}
            <button onClick={addItem} className="w-full py-2.5 border-2 border-dashed border-gray-200 rounded-lg text-sm text-gray-500 hover:border-primary-300 hover:text-primary-600 hover:bg-primary-50/50 transition-all flex items-center justify-center gap-2">
                <Plus className="w-4 h-4" /> Add Language
            </button>
        </div>
    );
}

function InterestsSection() {
    const { resumeData, setResumeData } = useResume();
    const [newInterest, setNewInterest] = useState('');
    const interests = resumeData.interests || [];

    const addInterest = () => {
        if (newInterest.trim()) {
            setResumeData(prev => ({ ...prev, interests: [...(prev.interests || []), newInterest.trim()] }));
            setNewInterest('');
        }
    };

    const removeInterest = (index) => {
        setResumeData(prev => ({ ...prev, interests: prev.interests.filter((_, i) => i !== index) }));
    };

    return (
        <div>
            <div className="flex flex-wrap gap-2 mb-3">
                {interests.map((interest, i) => (
                    <span key={i} className="inline-flex items-center gap-1 bg-gray-100 text-gray-700 px-3 py-1.5 rounded-lg text-sm">
                        {interest}
                        <button onClick={() => removeInterest(i)} className="text-gray-400 hover:text-red-500 ml-1 transition-colors"><Minus className="w-3 h-3" /></button>
                    </span>
                ))}
            </div>
            <div className="flex gap-2">
                <input className="input-field flex-1 text-sm" placeholder="Add an interest..." value={newInterest}
                    onChange={e => setNewInterest(e.target.value)} onKeyDown={e => e.key === 'Enter' && addInterest()} />
                <button onClick={addInterest} className="btn-primary text-sm px-4"><Plus className="w-4 h-4" /></button>
            </div>
        </div>
    );
}

function CustomSection() {
    const { resumeData, setResumeData, generateId } = useResume();
    const sections = resumeData.customSections || [];

    const addSection = () => {
        setResumeData(prev => ({
            ...prev,
            customSections: [...(prev.customSections || []), { id: generateId('custom'), label: '', bullets: [''] }],
        }));
    };

    const updateSection = (index, field, value) => {
        setResumeData(prev => {
            const updated = [...prev.customSections];
            updated[index] = { ...updated[index], [field]: value };
            return { ...prev, customSections: updated };
        });
    };

    const removeSection = (index) => {
        setResumeData(prev => ({ ...prev, customSections: prev.customSections.filter((_, i) => i !== index) }));
    };

    const addBullet = (secIndex) => {
        setResumeData(prev => {
            const updated = [...prev.customSections];
            updated[secIndex] = { ...updated[secIndex], bullets: [...updated[secIndex].bullets, ''] };
            return { ...prev, customSections: updated };
        });
    };

    const updateBullet = (secIndex, bulletIndex, value) => {
        setResumeData(prev => {
            const updated = [...prev.customSections];
            const bullets = [...updated[secIndex].bullets];
            bullets[bulletIndex] = value;
            updated[secIndex] = { ...updated[secIndex], bullets };
            return { ...prev, customSections: updated };
        });
    };

    const removeBullet = (secIndex, bulletIndex) => {
        setResumeData(prev => {
            const updated = [...prev.customSections];
            updated[secIndex] = { ...updated[secIndex], bullets: updated[secIndex].bullets.filter((_, i) => i !== bulletIndex) };
            return { ...prev, customSections: updated };
        });
    };

    return (
        <div className="space-y-4">
            {sections.map((sec, si) => (
                <div key={sec.id} className="border border-gray-100 rounded-lg p-3 bg-gray-50/50 space-y-2">
                    <div className="flex gap-2 items-center">
                        <input className="input-field flex-1 text-sm font-medium" placeholder="Section Title (e.g. Volunteer Work)"
                            value={sec.label} onChange={e => updateSection(si, 'label', e.target.value)} />
                        <button onClick={() => removeSection(si)} className="text-red-400 hover:text-red-600 p-1 transition-colors"><Minus className="w-4 h-4" /></button>
                    </div>
                    {(sec.bullets || []).map((bullet, bi) => (
                        <div key={bi} className="flex items-center gap-2">
                            <span className="text-gray-300 text-sm">•</span>
                            <input className="input-field flex-1 text-sm" placeholder="Bullet point..." value={bullet} maxLength={150}
                                onChange={e => updateBullet(si, bi, e.target.value)} />
                            <button onClick={() => removeBullet(si, bi)} className="text-red-400 hover:text-red-600 transition-colors"><Minus className="w-3 h-3" /></button>
                        </div>
                    ))}
                    <button onClick={() => addBullet(si)} className="text-sm text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1">
                        <Plus className="w-3 h-3" /> Add Bullet
                    </button>
                </div>
            ))}
            <button onClick={addSection} className="w-full py-3 border-2 border-dashed border-gray-200 rounded-lg text-sm text-gray-500 hover:border-primary-300 hover:text-primary-600 hover:bg-primary-50/50 transition-all flex items-center justify-center gap-2">
                <Plus className="w-4 h-4" /> Add Custom Section
            </button>
        </div>
    );
}
