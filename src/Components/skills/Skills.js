import React, { useState, useEffect, useRef } from 'react';
import "./Skills.css";

const frontendSkills = [
    { name: 'flutter', version: '3.19.0', desc: 'Cross-platform mobile framework', level: 90 },
    { name: 'react-native', version: '0.73.0', desc: 'Mobile app development', level: 85 },
    { name: 'react', version: '18.2.0', desc: 'Frontend UI library', level: 80 },
    { name: 'javascript', version: 'ES2024', desc: 'Core programming language', level: 85 },
    { name: 'html-css', version: '5/3', desc: 'Web fundamentals', level: 90 },
];

const backendSkills = [
    { name: 'node.js', version: '20.11.0', desc: 'Server-side runtime', level: 85 },
    { name: 'firebase', version: '10.8.0', desc: 'Backend-as-a-Service', level: 90 },
    { name: 'mongodb', version: '7.0', desc: 'NoSQL database', level: 80 },
    { name: 'aws', version: 'cloud', desc: 'Cloud infrastructure', level: 75 },
    { name: 'mysql', version: '8.0', desc: 'Relational database', level: 85 },
];

const Skills = () => {
    const [activeTab, setActiveTab] = useState('terminal');
    const [frontendCount, setFrontendCount] = useState(0);
    const [backendCount, setBackendCount] = useState(0);
    const [hasAnimated, setHasAnimated] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasAnimated) {
                    setHasAnimated(true);
                    let fCount = 0;
                    const frontendInterval = setInterval(() => {
                        fCount++;
                        setFrontendCount(fCount);
                        if (fCount >= frontendSkills.length) {
                            clearInterval(frontendInterval);
                            let bCount = 0;
                            const backendInterval = setInterval(() => {
                                bCount++;
                                setBackendCount(bCount);
                                if (bCount >= backendSkills.length) clearInterval(backendInterval);
                            }, 150);
                        }
                    }, 150);
                }
            },
            { threshold: 0.2 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, [hasAnimated]);

    const allDone = frontendCount >= frontendSkills.length && backendCount >= backendSkills.length;
    const allSkills = [...frontendSkills.map(s => ({...s, category: 'frontend'})), ...backendSkills.map(s => ({...s, category: 'backend'}))];

    return (
        <section className="skills section" id="skills" ref={sectionRef}>
            <div className="skills_terminal container">
                <div className="skills_terminal_top">
                    <div className="skills_terminal_dots">
                        <span className="skills_dot skills_dot--red"></span>
                        <span className="skills_dot skills_dot--yellow"></span>
                        <span className="skills_dot skills_dot--green"></span>
                    </div>
                    <span className="skills_terminal_path">~/zubair-khan/skills</span>
                    <div className="skills_terminal_tabs">
                        <button
                            className={`skills_tab ${activeTab === 'terminal' ? 'skills_tab--active' : ''}`}
                            onClick={() => setActiveTab('terminal')}
                        >
                            TERMINAL
                        </button>
                        <button
                            className={`skills_tab ${activeTab === 'output' ? 'skills_tab--active' : ''}`}
                            onClick={() => setActiveTab('output')}
                        >
                            OUTPUT
                        </button>
                    </div>
                </div>

                {/* ===== TERMINAL VIEW ===== */}
                <div className={`skills_terminal_body ${activeTab === 'terminal' ? 'skills_view--active' : 'skills_view--hidden'}`}>
                    <div className="skills_cmd_line">
                        <span className="skills_prompt">$</span>
                        <span className="skills_cmd">npm install</span>
                        <span className="skills_cmd_flag">--save</span>
                        <span className="skills_cmd_arg">full-stack-skills</span>
                    </div>

                    <div className="skills_section_header">
                        <span className="skills_section_icon">&#9656;</span>
                        <span className="skills_section_label">Frontend & Mobile</span>
                        <span className="skills_section_count">{frontendSkills.length} packages</span>
                    </div>

                    <div className="skills_packages">
                        {frontendSkills.map((skill, i) => (
                            <div
                                className={`skills_package ${i < frontendCount ? 'visible' : ''}`}
                                key={skill.name}
                                style={{ transitionDelay: `${i * 0.05}s` }}
                            >
                                <div className="skills_package_left">
                                    <span className="skills_package_status">
                                        {i < frontendCount ? '✓' : '○'}
                                    </span>
                                    <div className="skills_package_info">
                                        <div className="skills_package_name_row">
                                            <span className="skills_package_name">{skill.name}</span>
                                            <span className="skills_package_version">@{skill.version}</span>
                                        </div>
                                        <span className="skills_package_desc">{skill.desc}</span>
                                    </div>
                                </div>
                                <div className="skills_package_right">
                                    <div className="skills_package_bar">
                                        <div
                                            className="skills_package_fill"
                                            style={{ width: i < frontendCount ? `${skill.level}%` : '0%' }}
                                        ></div>
                                    </div>
                                    <span className="skills_package_percent">{skill.level}%</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className={`skills_divider ${frontendCount >= frontendSkills.length ? 'visible' : ''}`}></div>

                    <div className={`skills_section_header skills_section_header--backend ${frontendCount >= frontendSkills.length ? 'visible' : ''}`}>
                        <span className="skills_section_icon">&#9656;</span>
                        <span className="skills_section_label">Backend & Cloud</span>
                        <span className="skills_section_count">{backendSkills.length} packages</span>
                    </div>

                    <div className="skills_packages">
                        {backendSkills.map((skill, i) => (
                            <div
                                className={`skills_package ${i < backendCount ? 'visible' : ''}`}
                                key={skill.name}
                                style={{ transitionDelay: `${i * 0.05}s` }}
                            >
                                <div className="skills_package_left">
                                    <span className="skills_package_status skills_package_status--purple">
                                        {i < backendCount ? '✓' : '○'}
                                    </span>
                                    <div className="skills_package_info">
                                        <div className="skills_package_name_row">
                                            <span className="skills_package_name skills_package_name--purple">{skill.name}</span>
                                            <span className="skills_package_version">@{skill.version}</span>
                                        </div>
                                        <span className="skills_package_desc">{skill.desc}</span>
                                    </div>
                                </div>
                                <div className="skills_package_right">
                                    <div className="skills_package_bar">
                                        <div
                                            className="skills_package_fill skills_package_fill--purple"
                                            style={{ width: i < backendCount ? `${skill.level}%` : '0%' }}
                                        ></div>
                                    </div>
                                    <span className="skills_package_percent">{skill.level}%</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className={`skills_done ${allDone ? 'visible' : ''}`}>
                        <span className="skills_prompt">$</span>
                        <span className="skills_success">All {allSkills.length} packages installed successfully</span>
                        <span className="skills_cursor">|</span>
                    </div>
                </div>

                {/* ===== OUTPUT VIEW (GRID CARDS) ===== */}
                <div className={`skills_output_body ${activeTab === 'output' ? 'skills_view--active' : 'skills_view--hidden'}`}>
                    <div className="skills_output_section">
                        <h3 className="skills_output_title">
                            <span className="skills_output_dot skills_output_dot--cyan"></span>
                            Frontend & Mobile
                        </h3>
                        <div className="skills_grid">
                            {frontendSkills.map(skill => (
                                <div className="skills_card" key={skill.name}>
                                    <div className="skills_card_ring">
                                        <svg viewBox="0 0 36 36" className="skills_card_svg">
                                            <path
                                                className="skills_ring_bg"
                                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                            />
                                            <path
                                                className="skills_ring_fill"
                                                strokeDasharray={`${skill.level}, 100`}
                                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                            />
                                        </svg>
                                        <span className="skills_card_percent">{skill.level}%</span>
                                    </div>
                                    <span className="skills_card_name">{skill.name}</span>
                                    <span className="skills_card_ver">v{skill.version}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="skills_output_section">
                        <h3 className="skills_output_title">
                            <span className="skills_output_dot skills_output_dot--purple"></span>
                            Backend & Cloud
                        </h3>
                        <div className="skills_grid">
                            {backendSkills.map(skill => (
                                <div className="skills_card skills_card--purple" key={skill.name}>
                                    <div className="skills_card_ring">
                                        <svg viewBox="0 0 36 36" className="skills_card_svg">
                                            <path
                                                className="skills_ring_bg"
                                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                            />
                                            <path
                                                className="skills_ring_fill skills_ring_fill--purple"
                                                strokeDasharray={`${skill.level}, 100`}
                                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                            />
                                        </svg>
                                        <span className="skills_card_percent">{skill.level}%</span>
                                    </div>
                                    <span className="skills_card_name">{skill.name}</span>
                                    <span className="skills_card_ver">v{skill.version}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
