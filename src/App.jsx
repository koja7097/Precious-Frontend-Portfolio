import {useEffect} from 'react';
import './App.css'
import Navbar from './Component/Navbar.jsx'
import { Button } from '@mui/material'
import Header from './Component/Header.jsx'
import Projects from './Component/Projects.jsx'
import Contact from './Component/Contact.jsx'
import ParticlesBg from './Component/ParticlesBg.jsx'
import { Helmet } from 'react-helmet'
import Skills from './Component/Skills.jsx';
import Stats from './Component/Stats.jsx';
import Testimonials from './Component/Testimonial.jsx';
import ExperienceTimeline from './Component/ExperienceTimeline.jsx';
import Aos from 'aos'
import "aos/dist/aos.css"

function App({mode, setMode}) {

 useEffect(() => {
   Aos.init({duration: 1000});
 }, []);


  return (
    <>
    <div style={{position: "relative"}}>
      <Helmet>
        <title>Precious | Frontend Developer</title>
        <meta
        name='description'
        content='Portfolio of Precious, a frontend developer specializing in React and Mordern UI.'/>
        <meta name='keywords'
        content='Frontend Developer, React, Portfolio, JavaScript, Web Developer'/>
        <meta property='og:title' content='Precious | Frontend Developer'/>
        <meta property='og:description' content='Check out my Projects and Skills as a Frontend Developer.'/>
        <meta property='og:type' content='website'/>
      </Helmet>
      <ParticlesBg/>
      <Navbar mode={mode}  setMode={setMode}/>
      <Header/>
      <Skills/>
      <ExperienceTimeline/>
      <Projects/>
      <Stats/>
      <Testimonials/>
      <Contact/>
    </div>
    </>
  )
}

export default App
