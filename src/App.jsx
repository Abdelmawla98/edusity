import { useState } from 'react'
import NavBar from './Components/NavBar/NavBar'
import Hero from './Components/Hero/Hero'
import Programs from './Components/Programs/Programs'
import Title from './Components/Title/Title'
import About from './Components/About/About'
import Campus from './Components/Campus/Campus'
import Testimonials from './Components/Testimonials/Testimonials'
import Contact from './Components/Contact/Contact'
import Footer from './Components/Footer/Footer'
import VideoPlayer from './Components/VideoPlayer/VideoPlayer'

function App() {
    const [playState, setPlayState] = useState(false);
  return (
    <div>
    <div>
      <NavBar/>
      <Hero/>
      <Title title={"Our Program"} subTitle={"What We Offer"}/>
      <Programs/>
      <About setPlayState={setPlayState}/>
      <Title title={"Gallery"} subTitle={"Campus Photo"}/>
      <Campus/>
      <Title title={"Testimonals"} subTitle={"What student says"}/>
      <Testimonials/>
      <Title title={"Contact us"} subTitle={"Get in touch"}/>
      <Contact/>
      <Footer/>
    </div>
    <VideoPlayer playState={playState} setPlayState={setPlayState}/>
    </div>
  )
}

export default App
