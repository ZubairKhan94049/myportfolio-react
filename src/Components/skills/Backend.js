import React from 'react'

const Backend = () => {
    return (
        <div className='skills_content'>
            <div className="skills_card_header">
                <i className='bx bx-server skills_header_icon'></i>
                <h3 className="skills_title">Backend & Cloud</h3>
            </div>

            <div className="skills_box">
                <div className="skills_group">
                    <div className="skills_data">
                        <div className="skills_bar_wrapper">
                            <h3 className="skill_name">Node.js</h3>
                            <div className="skills_bar"><div className="skills_fill skills_fill--purple" style={{width: '85%'}}></div></div>
                        </div>
                    </div>

                    <div className="skills_data">
                        <div className="skills_bar_wrapper">
                            <h3 className="skill_name">Firebase</h3>
                            <div className="skills_bar"><div className="skills_fill skills_fill--purple" style={{width: '90%'}}></div></div>
                        </div>
                    </div>

                    <div className="skills_data">
                        <div className="skills_bar_wrapper">
                            <h3 className="skill_name">MongoDB</h3>
                            <div className="skills_bar"><div className="skills_fill skills_fill--purple" style={{width: '80%'}}></div></div>
                        </div>
                    </div>

                    <div className="skills_data">
                        <div className="skills_bar_wrapper">
                            <h3 className="skill_name">AWS</h3>
                            <div className="skills_bar"><div className="skills_fill skills_fill--purple" style={{width: '75%'}}></div></div>
                        </div>
                    </div>

                    <div className="skills_data">
                        <div className="skills_bar_wrapper">
                            <h3 className="skill_name">MySQL</h3>
                            <div className="skills_bar"><div className="skills_fill skills_fill--purple" style={{width: '85%'}}></div></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Backend
