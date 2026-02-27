const ACTION_VERBS = [
    'Achieved', 'Administered', 'Analyzed', 'Architected', 'Automated', 'Built', 'Collaborated',
    'Communicated', 'Completed', 'Configured', 'Coordinated', 'Created', 'Debugged', 'Decreased',
    'Delivered', 'Deployed', 'Designed', 'Developed', 'Directed', 'Documented', 'Drove', 'Enabled',
    'Engineered', 'Enhanced', 'Established', 'Evaluated', 'Exceeded', 'Executed', 'Expanded',
    'Facilitated', 'Generated', 'Grew', 'Guided', 'Handled', 'Identified', 'Implemented', 'Improved',
    'Increased', 'Influenced', 'Initiated', 'Innovated', 'Integrated', 'Introduced', 'Launched',
    'Led', 'Maintained', 'Managed', 'Mentored', 'Migrated', 'Monitored', 'Negotiated', 'Operated',
    'Optimized', 'Orchestrated', 'Organized', 'Oversaw', 'Performed', 'Pioneered', 'Planned',
    'Presented', 'Prioritized', 'Produced', 'Provided', 'Published', 'Rebuilt', 'Reduced', 'Refined',
    'Reorganized', 'Replaced', 'Resolved', 'Restructured', 'Reviewed', 'Revitalized', 'Scaled',
    'Secured', 'Simplified', 'Spearheaded', 'Standardized', 'Streamlined', 'Strengthened',
    'Supervised', 'Supported', 'Surpassed', 'Trained', 'Transformed', 'Troubleshot', 'Upgraded'
];

const STANDARD_SECTIONS = ['summary', 'experience', 'education', 'skills', 'projects', 'certifications', 'languages', 'interests'];

export function calculateATSScore(resumeData, sectionOrder, sectionVisibility) {
    const checks = [];
    let totalScore = 0;
    let maxScore = 0;

    // 1. Has work experience (15 pts)
    maxScore += 15;
    const hasExp = resumeData.experience && resumeData.experience.length > 0;
    if (hasExp) {
        totalScore += 15;
        checks.push({ label: 'Work experience included', pass: true, weight: 15 });
    } else {
        checks.push({ label: 'Add work experience', pass: false, weight: 15 });
    }

    // 2. Action verbs in bullets (15 pts)
    maxScore += 15;
    if (hasExp) {
        const allBullets = resumeData.experience.flatMap(e => e.bullets || []);
        const verbBullets = allBullets.filter(b => {
            const firstWord = b.trim().split(/\s+/)[0];
            return ACTION_VERBS.some(v => v.toLowerCase() === firstWord.toLowerCase());
        });
        const ratio = allBullets.length > 0 ? verbBullets.length / allBullets.length : 0;
        const pts = Math.round(ratio * 15);
        totalScore += pts;
        checks.push({
            label: `Action verbs in bullets (${verbBullets.length}/${allBullets.length})`,
            pass: ratio >= 0.7,
            weight: 15,
            score: pts,
        });
    } else {
        checks.push({ label: 'Action verbs in bullets', pass: false, weight: 15 });
    }

    // 3. Has education (10 pts)
    maxScore += 10;
    const hasEdu = resumeData.education && resumeData.education.length > 0;
    if (hasEdu) {
        totalScore += 10;
        checks.push({ label: 'Education section included', pass: true, weight: 10 });
    } else {
        checks.push({ label: 'Add education section', pass: false, weight: 10 });
    }

    // 4. Has skills (10 pts)
    maxScore += 10;
    const hasSkills = resumeData.skills && resumeData.skills.length > 0;
    if (hasSkills) {
        totalScore += 10;
        checks.push({ label: 'Skills section included', pass: true, weight: 10 });
    } else {
        checks.push({ label: 'Add skills section', pass: false, weight: 10 });
    }

    // 5. Has summary (10 pts)
    maxScore += 10;
    const hasSummary = resumeData.summary && resumeData.summary.trim().length > 50;
    if (hasSummary) {
        totalScore += 10;
        checks.push({ label: 'Professional summary included', pass: true, weight: 10 });
    } else {
        checks.push({ label: 'Add a professional summary (50+ chars)', pass: false, weight: 10 });
    }

    // 6. Contact info complete (10 pts)
    maxScore += 10;
    const pi = resumeData.personalInfo || {};
    const hasContact = pi.email && pi.phone && pi.firstName && pi.lastName;
    if (hasContact) {
        totalScore += 10;
        checks.push({ label: 'Contact information complete', pass: true, weight: 10 });
    } else {
        checks.push({ label: 'Complete your contact information', pass: false, weight: 10 });
    }

    // 7. Standard section headers (10 pts)
    maxScore += 10;
    const visibleSections = Object.entries(sectionVisibility || {})
        .filter(([_, v]) => v)
        .map(([k]) => k);
    const standardCount = visibleSections.filter(s => STANDARD_SECTIONS.includes(s)).length;
    const headerPts = Math.min(10, Math.round((standardCount / 4) * 10));
    totalScore += headerPts;
    checks.push({
        label: `Standard section headers (${standardCount} used)`,
        pass: standardCount >= 4,
        weight: 10,
        score: headerPts,
    });

    // 8. Skills categorized (10 pts)
    maxScore += 10;
    const isCategorized = resumeData.skillDisplayMode === 'categorized' && hasSkills;
    if (isCategorized) {
        totalScore += 10;
        checks.push({ label: 'Skills are categorized', pass: true, weight: 10 });
    } else if (hasSkills) {
        totalScore += 5;
        checks.push({ label: 'Categorize your skills for better ATS parsing', pass: false, weight: 10, score: 5 });
    } else {
        checks.push({ label: 'Add and categorize skills', pass: false, weight: 10 });
    }

    // 9. Date consistency (5 pts)
    maxScore += 5;
    const allDates = [
        ...resumeData.experience.map(e => ({ start: e.startDate, end: e.endDate })),
        ...resumeData.education.map(e => ({ start: e.startDate, end: e.endDate })),
    ];
    const datesPresent = allDates.every(d => d.start);
    if (datesPresent && allDates.length > 0) {
        totalScore += 5;
        checks.push({ label: 'Dates are consistent', pass: true, weight: 5 });
    } else {
        checks.push({ label: 'Add dates to all entries', pass: false, weight: 5 });
    }

    // 10. No empty bullets (5 pts)
    maxScore += 5;
    const emptyBullets = resumeData.experience.flatMap(e => e.bullets || []).filter(b => b.trim().length === 0);
    if (emptyBullets.length === 0) {
        totalScore += 5;
        checks.push({ label: 'No empty bullet points', pass: true, weight: 5 });
    } else {
        checks.push({ label: `Remove ${emptyBullets.length} empty bullet(s)`, pass: false, weight: 5 });
    }

    const finalScore = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;
    return { score: finalScore, checks, totalScore, maxScore };
}

export function matchKeywords(resumeText, jobDescription) {
    if (!jobDescription || !resumeText) return { matched: [], missing: [], matchRate: 0 };

    const stopWords = new Set(['the', 'a', 'an', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has',
        'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might', 'shall', 'can',
        'and', 'or', 'but', 'if', 'then', 'else', 'when', 'at', 'by', 'for', 'with', 'about', 'against',
        'between', 'through', 'during', 'before', 'after', 'above', 'below', 'to', 'from', 'up', 'down',
        'in', 'out', 'on', 'off', 'over', 'under', 'again', 'further', 'once', 'of', 'not', 'no', 'nor',
        'so', 'than', 'too', 'very', 'just', 'that', 'this', 'these', 'those', 'it', 'its', 'my', 'your',
        'we', 'they', 'them', 'our', 'what', 'which', 'who', 'whom', 'how', 'all', 'each', 'every', 'both',
        'few', 'more', 'most', 'other', 'some', 'such', 'into']);

    const extractKeywords = (text) => {
        return [...new Set(
            text.toLowerCase()
                .replace(/[^a-z0-9\s\+\#\.]/g, ' ')
                .split(/\s+/)
                .filter(w => w.length > 2 && !stopWords.has(w))
        )];
    };

    const jdKeywords = extractKeywords(jobDescription);
    const resumeTextLower = resumeText.toLowerCase();

    const matched = jdKeywords.filter(kw => resumeTextLower.includes(kw));
    const missing = jdKeywords.filter(kw => !resumeTextLower.includes(kw));
    const matchRate = jdKeywords.length > 0 ? Math.round((matched.length / jdKeywords.length) * 100) : 0;

    return { matched, missing, matchRate };
}

export { ACTION_VERBS };
