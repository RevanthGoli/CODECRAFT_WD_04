import React from 'react'
import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'

const About = () => {
    return (
        <div id='about' className='about'>
            <div className="about-title">
                <h1>About Me</h1>
                <img src={theme_pattern} alt="" />
            </div>
            <div className="about-section">
                <div className="about-right">
                    <div className="about-para">
                        <p>I am an experienced Frontend Developer with over a decade of professional expertise in the field. Throughout my career, I have had the privilege of collaborating with prestigious organizations, contributing to their success and growth.</p>
                        <p>My passion for frontend development is not only reflected in my extensive experience but also in the enthusiasm and dedication I bring to each project.</p>
                    </div>
                    <div className="about-skills">
                        <div className="about-skill">
                            <p>HTMl5 & CSS</p><hr style={{width:'50%'}}/>
                        </div>
                        <div className="about-skill">
                            <p>React Js</p><hr style={{width:'50%'}}/>
                        </div>
                        <div className="about-skill">
                            <p>Java-script</p><hr style={{width:'50%'}}/>
                        </div>
                        <div className="about-skill">
                            <p>AWS</p><hr style={{width:'50%'}}/>
                        </div>
                        <div className="about-skill">
                            <p>Flask</p><hr style={{width:'40%'}}/>
                        </div>
                    </div>
                </div>
            </div>
            <div className="about-achivements">
                <div className="about-achivement">
                    <h1>0</h1>
                    <p>Years of experience</p>
                </div>
                <hr />
                <div className="about-achivement">
                    <h1>5+</h1>
                    <p>Projects Completed</p>
                </div>          
            </div>
        </div>
    )
}

export default About
