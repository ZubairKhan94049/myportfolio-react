import React, { useState, useEffect } from 'react'

const Data = () => {
    const [typedLines, setTypedLines] = useState(0);

    useEffect(() => {
        const totalLines = 7;
        let current = 0;
        const interval = setInterval(() => {
            current++;
            setTypedLines(current);
            if (current >= totalLines) clearInterval(interval);
        }, 200);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="home_data">
            <div className="home_code_card">
                <div className="home_code_topbar">
                    <span className="home_code_dot home_code_dot--red"></span>
                    <span className="home_code_dot home_code_dot--yellow"></span>
                    <span className="home_code_dot home_code_dot--green"></span>
                    <span className="home_code_filename">developer.js</span>
                </div>
                <div className="home_code_body">
                    <div className={`home_code_line ${typedLines >= 1 ? 'visible' : ''}`}>
                        <span className="line_number">1</span>
                        <span className="code_keyword">const</span>{' '}
                        <span className="code_variable">developer</span>{' '}
                        <span className="code_operator">=</span>{' '}
                        <span className="code_bracket">{'{'}</span>
                    </div>
                    <div className={`home_code_line ${typedLines >= 2 ? 'visible' : ''}`}>
                        <span className="line_number">2</span>
                        {'  '}<span className="code_property">name</span>
                        <span className="code_operator">:</span>{' '}
                        <span className="code_string">"Zubair Khan"</span>
                        <span className="code_operator">,</span>
                    </div>
                    <div className={`home_code_line ${typedLines >= 3 ? 'visible' : ''}`}>
                        <span className="line_number">3</span>
                        {'  '}<span className="code_property">title</span>
                        <span className="code_operator">:</span>{' '}
                        <span className="code_string">"Full Stack Developer"</span>
                        <span className="code_operator">,</span>
                    </div>
                    <div className={`home_code_line ${typedLines >= 4 ? 'visible' : ''}`}>
                        <span className="line_number">4</span>
                        {'  '}<span className="code_property">experience</span>
                        <span className="code_operator">:</span>{' '}
                        <span className="code_string">"5+ years"</span>
                        <span className="code_operator">,</span>
                    </div>
                    <div className={`home_code_line ${typedLines >= 5 ? 'visible' : ''}`}>
                        <span className="line_number">5</span>
                        {'  '}<span className="code_property">skills</span>
                        <span className="code_operator">:</span>{' '}
                        <span className="code_bracket">[</span>
                        <span className="code_string">"Flutter"</span>
                        <span className="code_operator">,</span>{' '}
                        <span className="code_string">"React Native"</span>
                        <span className="code_operator">,</span>{' '}
                        <span className="code_string">"Node.js"</span>
                        <span className="code_operator">,</span>{' '}
                        <span className="code_string">"AWS"</span>
                        <span className="code_bracket">]</span>
                        <span className="code_operator">,</span>
                    </div>
                    <div className={`home_code_line ${typedLines >= 6 ? 'visible' : ''}`}>
                        <span className="line_number">6</span>
                        {'  '}<span className="code_property">focus</span>
                        <span className="code_operator">:</span>{' '}
                        <span className="code_string">"Full Stack & Mobile Apps"</span>
                    </div>
                    <div className={`home_code_line ${typedLines >= 7 ? 'visible' : ''}`}>
                        <span className="line_number">7</span>
                        <span className="code_bracket">{'}'}</span>
                        <span className="code_operator">;</span>
                    </div>
                </div>
            </div>

            <div className="home_actions">
                <a href="https://wa.me/923153767733" target="_blank" rel="noreferrer" className="button button--flex home_whatsapp">
                    <i className='bx bxl-whatsapp home_whatsapp_icon'></i>Say Hello
                </a>

                <div className="home_social_row">
                    <a href="https://github.com/ZubairKhan94049" className="home_social_link" target="_blank" rel="noreferrer" title="GitHub">
                        <i className="uil uil-github-alt"></i>
                    </a>
                    <a href="https://www.linkedin.com/in/zubair-khan-7015a4218" className="home_social_link" target="_blank" rel="noreferrer" title="LinkedIn">
                        <i className="uil uil-linkedin-alt"></i>
                    </a>
                    <a href="https://www.instagram.com/zubai_rkhan94049_/" className="home_social_link" target="_blank" rel="noreferrer" title="Instagram">
                        <i className="uil uil-instagram"></i>
                    </a>
                    <a href="https://www.facebook.com/zubair.zubairkhan.90038" className="home_social_link" target="_blank" rel="noreferrer" title="Facebook">
                        <i className="uil uil-facebook"></i>
                    </a>
                    <a href="mailto:zubairkhan94049@gmail.com" className="home_social_link" target="_blank" rel="noreferrer" title="Gmail">
                        <i className="uil uil-envelope"></i>
                    </a>
                </div>
            </div>
        </div>
    )
}

export default Data
