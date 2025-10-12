import React from 'react'
import './Program.css'

const Program = ({image, icon, text}) => {
  return (
        <div className="program">
            <img src={image} alt="" />
            <div className="caption">
                <img src={icon} alt="" />
                <p>{text}</p>
            </div>
        </div>
  )
}

export default Program