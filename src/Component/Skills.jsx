import { Container, Grid, Typography, Paper, LinearProgress, Box } from "@mui/material";
import { FaReact, FaHtml5, FaCss3Alt, FaJsSquare, FaBootstrap, FaNodeJs, FaGitAlt } from "react-icons/fa";

const skills = [
    {icon: <FaReact size={40} color="#61DBFB"/>, name: "React", level: 90},
     {icon: <FaJsSquare size={40} color="#f7df1e"/>, name: "JavaScript", level: 85},
    {icon: <FaNodeJs size={40} color="#3c873a"/>, name: "NodeJs", level: 70},
    {icon: <FaHtml5 size={40} color="#e34c26"/>, name: "HTML5", level: 95},
     {icon: <FaCss3Alt size={40} color="#264de4"/>, name: "CSS3", level: 90},
      {icon: <FaBootstrap size={40} color="#563d7c"/>, name: "Bootstrap", level: 80},
       {icon: <FaGitAlt size={40} color="#949292ff"/>, name: "Git", level: 80},
]

const Skills = () => {
return(
    <Container id="skills" maxWidth="lg" sx={{py: 8}}>
        <Typography variant="h4" textAlign="center" gutterBottom data-aos="fade-down">
            Skills
        </Typography>
        <Grid container spacing={3} justifyContent="center">
            {skills.map((skill, i)=> (
                <Grid item xs={6} sm={4} md={2} key={i}>
                    <Paper
                       elevation={4}
                    sx={{p: 3, textAlign: "center", transition: "0.3s", "&:hover": 
                        {transform: "scale(1.1)", boxShadow: "0 8px 20px rgba(0, 0, 0, 0.2)"},
                    }}
                    data-aos="flip-left"
                    data-aos-delay={i* 150}
                    >
                     <Box textAlign="center" mb={2}>
                        {skill.icon}
                        <Typography variant="subtitle1" mt={1}>{skill.name}</Typography>
                    </Box>

                    {/* Progress Bar */}
                    <Box>
                    <LinearProgress
                    variant="determinate"
                    value={skill.level}
                    sx={{
                    height: 10,
                    borderRadius: 5,
                    backgroundColor: "#eee",
                    "& .MuiLinearProgress-Bar": {
                    backgroundColor: skill.icon.props.color || "#1976d2"
                    },
                    }}
                    />
                    <Typography variant="caption"
                    display="block"
                    align="right"
                    mt={0.5}>{skill.level}</Typography>
                    </Box>
                    </Paper>
                    </Grid>
            ))}
        </Grid>
    </Container>
)
}
export default Skills;