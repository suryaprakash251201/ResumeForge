const FALLBACK_BULLET_IMPROVEMENTS = {
    'manage': [
        'Orchestrated end-to-end operations delivering measurable improvements in efficiency',
        'Directed cross-functional team initiatives resulting in streamlined workflows',
        'Spearheaded operational improvements reducing processing time by significant margins',
    ],
    'develop': [
        'Engineered robust solutions leveraging modern technologies and best practices',
        'Architected and implemented scalable systems supporting business growth',
        'Built high-performance applications serving diverse user requirements',
    ],
    'support': [
        'Delivered comprehensive technical support resolving complex issues efficiently',
        'Provided expert-level assistance improving customer satisfaction metrics',
        'Maintained critical systems ensuring 99.9% uptime across infrastructure',
    ],
    'default': [
        'Implemented strategic initiatives driving measurable business outcomes',
        'Collaborated with stakeholders to deliver high-impact solutions on schedule',
        'Optimized processes resulting in improved operational efficiency and cost savings',
    ],
};

const FALLBACK_SUMMARIES = {
    'engineer': 'Results-driven engineer with a strong background in designing, developing, and maintaining robust technical solutions. Experienced in collaborating with cross-functional teams to deliver high-quality products. Passionate about leveraging modern technologies to solve complex challenges and drive innovation.',
    'developer': 'Skilled developer with expertise in building scalable, user-centric applications using modern frameworks and best practices. Proven track record of delivering clean, maintainable code and collaborating effectively in agile environments. Committed to continuous learning and adopting emerging technologies.',
    'manager': 'Dynamic professional with demonstrated leadership in managing teams, driving projects to completion, and achieving organizational goals. Skilled in strategic planning, stakeholder communication, and fostering high-performance team cultures. Focused on delivering measurable results through effective resource management.',
    'designer': 'Creative designer with a keen eye for aesthetics and user experience. Experienced in crafting visually compelling designs that align with brand identity and business objectives. Proficient in modern design tools and collaborative workflows to deliver impactful digital experiences.',
    'default': 'Motivated professional with a strong foundation in delivering quality work and driving continuous improvement. Experienced in collaborating with diverse teams to achieve project goals efficiently. Passionate about leveraging skills and expertise to contribute meaningfully to organizational success.',
};

const FALLBACK_SKILLS = {
    'network engineer': ['TCP/IP', 'Routing & Switching', 'Firewalls', 'VPN', 'DNS', 'DHCP', 'Network Monitoring', 'Cisco IOS', 'Wireshark', 'Load Balancing'],
    'software developer': ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'Git', 'REST APIs', 'SQL', 'Docker', 'CI/CD'],
    'cloud engineer': ['AWS', 'Azure', 'GCP', 'Terraform', 'Kubernetes', 'Docker', 'CI/CD', 'Linux', 'Monitoring', 'Security'],
    'data analyst': ['Python', 'SQL', 'Excel', 'Tableau', 'Power BI', 'Statistics', 'Data Visualization', 'ETL', 'R', 'Machine Learning'],
    'project manager': ['Agile', 'Scrum', 'JIRA', 'Risk Management', 'Budgeting', 'Stakeholder Management', 'MS Project', 'Communication', 'Leadership', 'Planning'],
    'default': ['Communication', 'Problem Solving', 'Teamwork', 'Time Management', 'Leadership', 'Analytical Thinking', 'Adaptability', 'Organization'],
};

export async function improveBullet(bullet, apiKey) {
    if (apiKey) {
        try {
            const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${apiKey}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    model: 'llama3-70b-8192',
                    messages: [
                        {
                            role: 'system',
                            content: 'You are a professional resume writer. Improve the given bullet point to be more impactful. Start with a strong action verb. Include quantifiable metrics where possible. Keep it under 150 characters. Return ONLY the improved bullet point, nothing else.'
                        },
                        { role: 'user', content: `Improve this resume bullet point: "${bullet}"` }
                    ],
                    temperature: 0.7,
                    max_tokens: 200,
                }),
            });
            const data = await response.json();
            if (data.choices && data.choices[0]) {
                return data.choices[0].message.content.trim().replace(/^["']|["']$/g, '');
            }
        } catch (e) {
            console.warn('AI API failed, using fallback:', e);
        }
    }

    const bulletLower = bullet.toLowerCase();
    for (const [key, suggestions] of Object.entries(FALLBACK_BULLET_IMPROVEMENTS)) {
        if (bulletLower.includes(key)) {
            return suggestions[Math.floor(Math.random() * suggestions.length)];
        }
    }
    return FALLBACK_BULLET_IMPROVEMENTS.default[Math.floor(Math.random() * FALLBACK_BULLET_IMPROVEMENTS.default.length)];
}

export async function generateSummary(jobTitle, skills, apiKey) {
    if (apiKey) {
        try {
            const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${apiKey}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    model: 'llama3-70b-8192',
                    messages: [
                        {
                            role: 'system',
                            content: 'You are a professional resume writer. Generate a 3-4 sentence professional summary for a resume. Make it impactful and ATS-friendly. Return ONLY the summary text, nothing else.'
                        },
                        { role: 'user', content: `Generate a professional resume summary for a ${jobTitle} with skills in: ${skills.join(', ')}` }
                    ],
                    temperature: 0.7,
                    max_tokens: 300,
                }),
            });
            const data = await response.json();
            if (data.choices && data.choices[0]) {
                return data.choices[0].message.content.trim();
            }
        } catch (e) {
            console.warn('AI API failed, using fallback:', e);
        }
    }

    const titleLower = (jobTitle || '').toLowerCase();
    for (const [key, summary] of Object.entries(FALLBACK_SUMMARIES)) {
        if (titleLower.includes(key)) return summary;
    }
    return FALLBACK_SUMMARIES.default;
}

export async function suggestSkills(jobTitle, apiKey) {
    if (apiKey) {
        try {
            const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${apiKey}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    model: 'llama3-70b-8192',
                    messages: [
                        {
                            role: 'system',
                            content: 'You are a career advisor. Given a job title, suggest 10 relevant technical and soft skills. Return ONLY a JSON array of strings, nothing else. Example: ["Skill1","Skill2",...]'
                        },
                        { role: 'user', content: `Suggest 10 relevant skills for a ${jobTitle}` }
                    ],
                    temperature: 0.7,
                    max_tokens: 200,
                }),
            });
            const data = await response.json();
            if (data.choices && data.choices[0]) {
                try {
                    return JSON.parse(data.choices[0].message.content.trim());
                } catch {
                    return data.choices[0].message.content.trim().split(',').map(s => s.trim().replace(/["[\]]/g, ''));
                }
            }
        } catch (e) {
            console.warn('AI API failed, using fallback:', e);
        }
    }

    const titleLower = (jobTitle || '').toLowerCase();
    for (const [key, skills] of Object.entries(FALLBACK_SKILLS)) {
        if (titleLower.includes(key.split(' ')[0])) return skills;
    }
    return FALLBACK_SKILLS.default;
}
