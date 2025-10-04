import {Container, Grid, Paper, Typography} from "@mui/material";
import CountUp from "react-countup";

const stats = [
    {label: "Projects Completed", value: 40},
    {label: "Happy Clients", value: 20},
    {label: "Years Experience", value: 4},
];

function Stats() {
return (
    <Container id="stats" maxWidth="lg" sx={{py: 8}}>
        <Grid container spacing={6}  justifyContent="center">
            {stats.map((s, i)=> (
                <Grid item xs={12} sm={4} key={i}>
                    <Paper
                    elevation={3}
                    sx={{p: 4, textAlign: "center"}}
                    data-aos="fade-up"
                    data-aos-delay={i*1}
                    >
                    <Typography variant="h3" color="primary">
                        <CountUp end={s.value} duration={2}/>
                        +
                    </Typography>
                    <Typography variant="subtitle1">{s.label}</Typography>
                    </Paper>
                    </Grid>
            ))}
        </Grid>
    </Container>
)
}

export default Stats;