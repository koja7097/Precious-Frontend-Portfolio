import { Container, Typography } from "@mui/material";
import {Timeline, TimelineItem, TimelineSeparator, TimelineConnector, TimelineContent, TimelineDot} from "@mui/lab";

function ExperienceTimeline() {
    const experience = [
              {
            year: "2025 - Present",
            title: "Frontend Developer | Tech Lead",
            place: "Web3 Africa",
            desc: `Create and maintain Front-end code, Optimize UI load time & performance, Review team's code to provide additional perspective if necesary, and catch any missed Error,`
        },
        {
            year: "2023 - Present",
            title: "Frontend Developer",
            place: "Freelance",
            desc: "Building responsive websites and dashboards, e-commerce, portals, portfolios with React, MUI, Ant UI, Bootstrap and Tailwind",
        },
              {
            year: "2021",
            title: "Frontend Developer",
            place: "Start Innovation Hub",
            desc: "Created over 80 web pages, graphics and online marketing materials using HTML, CSS, JavaScript, React, TypeScript and modern design frameworks in collaboration with UX development and marketing team.",
        },
              {
            year: "2020",
            title: "Frontend Developer",
            place: "Learning Journey",
            desc: "Started my Journey with HTML, CSS, and JavaScript, then moved into the amazing React ecosystem.",
        },
    ]

    return (
        <Container id="experience" maxWidth="md" sx={{py: 8}}>
            <Typography
            variant="h4"
            gutterBottom
            align="center"
            data-aos="fade-up"
            >
                Experience Timeline
            </Typography>
            <Timeline position="alternate">
                {experience.map((exp, i)=>(
                    <TimelineItem key={i}>
                        <TimelineSeparator>
                            <TimelineDot color="primary"/>
                            {i !== experience.length - 1 && <TimelineConnector/>}
                        </TimelineSeparator>
                        <TimelineContent>
                                <Typography variant="h6">{exp.title}</Typography>
                                <Typography variant="subtitle2" color="text.secondary">{exp.year} - {exp.place}</Typography>
                                <Typography>{exp.desc}</Typography>
                            </TimelineContent>
                    </TimelineItem>
                ))}
            </Timeline>
        </Container>
    )
}
export default ExperienceTimeline;
