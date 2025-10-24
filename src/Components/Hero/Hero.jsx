import React from 'react'
import './Hero.css'
import dark_arrow from '../../assets/dark-arrow.png'

const Hero = () => {
  return (
    <div className='hero container' >
        <div className="hero-text">
            <h1>We insure better education for a better world</h1>
            <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                Totam nemo qui sint quisquam? Deleniti, a. Possimus eveniet voluptatum minima eos nemo.
                 Dolore soluta voluptatum nesciunt,
                 numquam molestias consectetur quaerat voluptatem!
            </p>
            <button className='btn' >Eplore more
                <img src={dark_arrow} alt=""/>
            </button>
        </div>
    </div>
  )
}

export default Hero