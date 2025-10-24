import React from 'react'
import './Contact.css'
import white_arrow from '../../assets/white-arrow.png'
import mail_icon from '../../assets/mail-icon.png'
import msg_icon from '../../assets/msg-icon.png'
import phone_icon from '../../assets/phone-icon.png'
import location_icon from  '../../assets/location-icon.png'   
import { useState } from 'react'

const Contact = () => {

  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
  event.preventDefault();
  setResult("Sending...");

  const formData = new FormData(event.target);
  formData.append("access_key", "a5ea7087-9080-436f-9e80-d6a8571026ee");

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully ✅");
      event.target.reset();
    } else {
      console.error("Error:", data);
      setResult(data.message || "Submission failed. Please try again.");
    }
  } catch (error) {
    console.error("Network error:", error);
    setResult("Something went wrong. Please check your connection.");
  }
};

    
  return (
    <div className='contact'>
        <div className="left">
        <div className="cont">
            <h3>Send us message</h3>
            <img src={msg_icon} alt="" className='img-styling'/>
        </div>
            <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Cupiditate,
                 reprehenderit optio. Consectetur deserunt iste quas quia debitis,
                  eveniet nesciunt autem dolore officiis placeat.
                 Sunt sit aliquid, commodi eum voluptas fugit.
            </p>
            <div className="cont">
                <img src={mail_icon} alt="" className='img-styling'/>
                <p>m.hemeda@live.com</p>
            </div>
            <div className="cont">
                <img src={phone_icon} alt="" className='img-styling'/>
                <p>+971 56 522 4752</p>
            </div>
            <div className="cont">
                <img src={location_icon} alt="" className='img-styling'/>
                <p>Baniyas, East 10, Abu Dhabi UAE</p>
            </div>

        </div>
        <div className="right">
            <form onSubmit={onSubmit} >
                <label htmlFor="name">Your name</label>
                <input id='name' name='name' type="text" placeholder='Enter your name' autoComplete="name"/>
                <label htmlFor="phone">Phone number</label>
                <input id='phone' name='phone' type="text" placeholder='Enter your mobile number' autoComplete="tel"/>
                <label htmlFor="text">Write your message here</label>
                <textarea id='text' name='message' type="text" rows={6} placeholder='Enter your message'/>
                 <button className='btn dark-btn'>Submit now  <img src={white_arrow} alt="" /></button>
            </form>
            <span>{result}</span>
        </div>
    </div>
  )
}

export default Contact