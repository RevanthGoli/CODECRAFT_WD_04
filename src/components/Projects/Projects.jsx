import React from 'react'
import './Projects.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import mywork_data from '../../assets/mywork_data' // Ensure this imports your data array
import arrow_icon from '../../assets/arrow_icon.svg'

const Projects = () => { // Renamed to 'Projects' for better React practice
    return (
        <div id='projects' className='project'>
            <div className="project-title">
                <h1>My Projects</h1>
                <img src={theme_pattern} alt="Theme Pattern" />
            </div>

            <div className="project-container">
                {/* Map over the data and wrap each image with an <a> tag.
                  We also check if w_url exists before rendering the link.
                */}
                {mywork_data.map((work, index) => {
                    // Use standard <a> tag for external linking
                    return (
                        <a 
                            key={index} 
                            href={work.w_url || '#'} // Use w_url if available, otherwise use '#'
                            target="_blank"        // Recommended: Opens link in a new tab
                            rel="noopener noreferrer" // Recommended: Security best practice
                            className="project-link" // Optional: Add a class for specific link styling
                        >
                            <img 
                                src={work.w_img} 
                                alt={work.w_name || `Project ${work.w_no}`} 
                            />
                        </a>
                    );
                })}
            </div>

            <div className="project-showmore">
                {/* Optional: Add a link here for the "Show More" section */}
                <p> Show More</p>
                <img src={arrow_icon} alt="Arrow icon" />
            </div>
        </div>
    )
}

export default Projects