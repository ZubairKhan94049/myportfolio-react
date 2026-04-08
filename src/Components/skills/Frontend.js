import React from 'react'

const Frontend = () => {
    return (
        <div className='skills_content'>
            <div className="skills_card_header">
                <i className='bx bx-code-alt skills_header_icon'></i>
                <h3 className="skills_title">Frontend & Mobile</h3>
            </div>

            <div className="skills_box">
                <div className="skills_group">
                    <div className="skills_data">
                        <div className="skills_bar_wrapper">
                            <h3 className="skill_name">Flutter</h3>
                            <div className="skills_bar"><div className="skills_fill" style={{width: '90%'}}></div></div>
                        </div>
                    </div>

                    <div className="skills_data">
                        <div className="skills_bar_wrapper">
                            <h3 className="skill_name">React Native</h3>
                            <div className="skills_bar"><div className="skills_fill" style={{width: '85%'}}></div></div>
                        </div>
                    </div>

                    <div className="skills_data">
                        <div className="skills_bar_wrapper">
                            <h3 className="skill_name">React</h3>
                            <div className="skills_bar"><div className="skills_fill" style={{width: '80%'}}></div></div>
                        </div>
                    </div>

                    <div className="skills_data">
                        <div className="skills_bar_wrapper">
                            <h3 className="skill_name">JavaScript</h3>
                            <div className="skills_bar"><div className="skills_fill" style={{width: '85%'}}></div></div>
                        </div>
                    </div>

                    <div className="skills_data">
                        <div className="skills_bar_wrapper">
                            <h3 className="skill_name">HTML / CSS</h3>
                            <div className="skills_bar"><div className="skills_fill" style={{width: '90%'}}></div></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Frontend
