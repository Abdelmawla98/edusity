
import React from 'react'
import './Programs.css'
import program_1 from './../../assets/program-1.png'
import program_2 from './../../assets/program-2.png'
import program_3 from './../../assets/program-3.png'
import program_icon_1 from './../../assets/program-icon-1.png'
import program_icon_2 from './../../assets/program-icon-2.png'
import program_icon_3 from './../../assets/program-icon-3.png'

import Program from './Program'


const Programs = () => {
  return (
    <div className='programs'>
        <Program image={program_1} icon={program_icon_1} text={"Graduation Degree"}/>
        <Program image={program_2} icon={program_icon_2} text={"Master Degree"}/>
        <Program image={program_3} icon={program_icon_3} text={"Post Graduation"}/>
    </div>
  )

}

export default Programs