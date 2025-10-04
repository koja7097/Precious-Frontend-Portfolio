import { Container, Typography, Button, Stack, Box } from "@mui/material";
//import { motion } from "framer-motion";
import Lottie from "lottie-react";
import codingAnim from "../assets/Coding.json";
import Particles from "react-tsparticles";
import {Typewriter} from "react-simple-typewriter";



function Header () {

  return (

<Box sx={{position: "relative", overflow: "hidden"}}>

<Particles
       options={{background: {color: "transparent"},
       fpsLimit: 60,
       particles: {
        color: {value: "#1976d2"},
        number: {value: 40},
        size: {value: {min: 1, max: 3}},
        move: { enable: true, speed: 2},
        links: {enable: true, color: "#673ab7"},
       },
    }}
    style={{position: "absolute"}}/>


  <Container
  maxWidth="lg"
  sx={{textAlign: {xs: "center", md: "left"}, py: 10,
   display: "flex",
   justifyContent: "space-between",
   flexDirection: {xs: "column-reverse", md: "row"},
   
}}
  >
   <Box>
      <Typography
      variant="h3"
      gutterBottom 
      sx={{fontSize: {xs: "2rem", md: "3rem"}, mt: "150px"}}
      >
        HI, I'm <span style={{color: "#1976d3", fontWeight: "bold"}}>Precious Samuel</span> 
        <span className="wave">&#128075;</span>
      </Typography>
{/* typed animation */}
      <Typography
      variant="h5"
      color="text.secondary"
      sx={{fontSize: {xs: "1.2rem", md: "1.5rem"}, mb: 2}}>
     {/*    Frontend Developer * React Enthusiast,  */}
      <Typewriter
      words={["Frontend Developer", "React Enthusiast", "Modern & Responsive Web Developer"]}
      loop
      cursor
      cursorStyle="|"
      typeSpeed={80}
      deleteSpeed={50}
      delaySpeed={1500}
      />

    </Typography>

      {/* About me */}

    <Typography
    variant="body1"
    sx={{mb: 3, color: "text.secondary", maxWidth: 500}} data-aos="fade-right"
    >
      I Build Modern, Responsive, and user-friendly web applications
      using React.js, JavaScript/TypeScript and UI-focused design -
      turning ideas into digital experience that impress and deliver
      results.
    </Typography>

      <Stack
      direction="row"
      spacing={2}
      justifyContent={{xs: "center", md: "flex-start"}}
      mt={4}
      >
        <Button variant="contained" color="primary" href="#project" fullWidth>
          View Projects
        </Button>
        <Button variant="outlined" color="secondary" href="#contact" fullWidth>
          Contact Me
        </Button>
      </Stack>
      </Box>

      {/* Rightside - Lottie animation */}
      <Box sx={{width: {xs: "100%", md: "50%"},
      mb: {xs: 4, md: 0}}}>
        <Lottie animationData={codingAnim} loop={true}/>
      </Box>
  </Container>
  </Box>
  )
}
export default Header; 