import { Container, Typography, Box } from "@mui/material";

function GithubStats() {
    return (
   <Container id="github" maxWidth="md" sx={{py:8, textAlign: "center"}}>
    <Typography variant="h4" gutterBottom data-aos="fade-up">
        Github Stats
    </Typography>
    <Box data-aos="zoom-in">
        <img
        src="https://github-readme-stats.vercel.app/api?username=koja7097&show_icons=true&theme=tokyonight"
        alt="Github stats"
        style={{width: "100%", maxWidth: 600}}
        />
    </Box>
   </Container>
    )
}
export default GithubStats;