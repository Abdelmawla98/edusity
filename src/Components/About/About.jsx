import React from 'react'
import './About.css'
import about_img from '../../assets/about.png'
import play_icon from '../../assets/play-icon.png'

const About = ({setPlayState}) => {
  return (
    <div className='about'>
        <div className="about-left">
            <img src={about_img} alt="" className='about-img'/>
            <img src={play_icon} alt="" className='play-icon' onClick={()=>{setPlayState(true)}}/>
        </div>
        <div className="about-right">
            <h3>About University</h3>
            <h2>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quod, corporis.</h2>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nostrum dignissimos architecto, cumque magni aliquam eaque.</p>
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit.</p>
            <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nemo, 
                minima perspiciatis sint temporibus recusandae aperiam, libero ullam asperiores distinctio cumque laborum ducimus totam natus ipsum beatae dignissimos,
                 quod quidem nulla. Omnis nisi magni cupiditate quaerat.</p>
        </div>
    </div>
  )
}

export default About