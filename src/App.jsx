import { useState } from 'react'
import NavBar from './Components/NavBar/NavBar'
import Hero from './Components/Hero/Hero'
import Programs from './Components/Programs/Programs'
import Title from './Components/Title/Title'
import About from './Components/About/About'

function App() {

  return (
    <div>
      <NavBar/>
      <Hero/>
      <Title title={"Our Program"} subTitle={"What We Offer"}/>
      <Programs/>
      <About/>
    </div>
  )
}

export default App
