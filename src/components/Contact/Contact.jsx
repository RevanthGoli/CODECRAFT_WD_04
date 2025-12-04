import React from 'react'
import './contact.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import mail_icon from '../../assets/mail_icon.svg'
import location_icon from '../../assets/location_icon.svg'
import call_icon from '../../assets/call_icon.svg'
import { useState } from 'react'


const contact = () => {
    // Imported form web3form website for easy form handling
    // api also available for free with limited submissions per month
    const [result, setResult] = useState("");
    const onSubmit = async (event) => {
        event.preventDefault();
        setResult("Sending....");
        const formData = new FormData(event.target);
        formData.append("access_key", "a691701d-17af-40b6-a8a3-d0b9d413f410");

        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();
        if (data.success) {
            alert("Form submitted successfully");
            setResult("Success");
        } else {
            setResult("Error");
        }
    };

    return (
        <div id='contact' className='contact'>
            <div className="contact-title">
                <h1>Get In Touch Me</h1>
                <img src={theme_pattern} alt="" />
            </div>
            <div className="contact-section">
                <div className="contact-left">
                    <h1>Let's Talk</h1>
                    <p> I'm currently avaliable to take on new projects, so feel free to send me a message about anything that you want me to work on. You can contact anytime. </p>
                    <div className="contact-details">
                        <div className="contact-detail">
                            <img src={mail_icon} alt="" /> <p>goli.revanth21@gmail.com</p>
                        </div>
                        <div className="contact-detail">
                            <img src={call_icon} alt="" /> <p>+91 6309148509</p>
                        </div>
                        <div className="contact-detail">
                            <img src={location_icon} alt="" /> <p> Vijayawada, India</p>
                        </div>
                    </div>
                </div>
                <form onSubmit = {onSubmit} className="contact-right">
                    <label htmlFor="">Your Name</label>
                    <input type="text" placeholder='Enter Your Name' name='name' />
                    <label htmlFor="">Your Email</label>
                    <input type="email" placeholder='Enter Your Email' name='email' />
                    <label htmlFor="">Your Message</label>
                    <textarea name="message" rows='8' placeholder='Enter Your Message'></textarea>
                    <button type="submit" className='contact-submit'>Submit Now</button>
                </form>
            </div>
        </div>
    )
}
import './contact.css'


export default contact