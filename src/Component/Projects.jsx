import { Container, Typography, Card, CardContent, Button } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import {Autoplay, Navigation, Pagination} from "swiper/modules";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css";
import { LazyLoadImage } from "react-lazy-load-image-component";



const project = [
      {
        title: "Admin Dashboard",
        img: '/admin.webp',
        link: "https://admin-dashboard-delta-sandy.vercel.app"
    },
      {
        title: "Product E-commerce Site",
        img: '/ecom.jpg',
        link: "https://storefront-ecom-rust.vercel.app"
    },
    {
        title: "Web3 Africa Official Website",
        img: '/web3 Africa.webp',
        link: "https://web3africaglobal.org"
    },
    {
        title: "Goldie Bridal Bead",
        img: '/Bridal Bead.jpg',
        link: "https://goldie-bridal-bead.netlify.app/"
    },
    {
        title: "Paint Service Site",
        img: '/Paint.jpg',
        link: "https://singular-naiad-9bca96.netlify.app/"

    },
      {
        title: "Patient Diagnosis History Dashboard",
        img: '/patientDashboard.jpg',
        link: "https://patient-dashboard-lyart-six.vercel.app/"

    },
        {
        title: "API Meal Search",
        img: '/foodSearch.jpg',
        link: "https://sunny-dusk-e73547.netlify.app/"

    },
        {
        title: " E-commerce Store (make your order)",
        img: '/meal.jpg',
        link: "https://meal-webcom.netlify.app/"

    },
         {
        title: "Chat Box",
        img: '/chatbox.jpg',
        link: "https://chat-blue-app.netlify.app/"

    },
         {
        title: "Movie App",
        img: '/movieapp.jpg',
        link: "https://meek-cannoli-faf3ce.netlify.app/"

    },
         {
        title: "Student Lesson Site",
        img: '/student.jpg',
        link: "https://fancy-pudding-cf1bfc.netlify.app/"

    },
];




const Projects = () => {

return(
 <Container id="project" maxWidth="lg" sx={{py:8}}>
 <Typography
 variant="h4"
 gutterBottom
 sx={{textAlign: " center", fontSize: {xs: "1.8rem", md: "2.5rem"}}}
 >
    Projects
 </Typography>

 <Swiper
 spaceBetween={20}
 slidesPerView={2}
 breakpoints={{
    640: {slidesPerView: 2},
    768: {slidesPerView: 2},
    1024: {slidesPerView: 3},
 }}
 autoplay = {{
    delay: 5000,
    disableOnInteraction: false,
 }}
 loop={true}// infinite loop
 navigation={false}//arrows
 pagination={{ clickable: true}}//clickable dots
 modules={[Autoplay, Navigation, Pagination]}
 >
    {project.map((p, i)=> (
    <SwiperSlide key={i}>
        <Card sx={{height: "100%"}}>
            <LazyLoadImage
            src={p.img}
            effect="blur"
            alt={p.title}
            width="100%"
            height="200px"
            style={{objectFit: "cover"}}
            />
            <CardContent>
                <Typography variant="h6" textAlign="center">
                    {p.title}
                <a href={p.link} target="_blank" rel="noopener noreferrer">
                     <Button >View</Button>
                </a>
                </Typography>
            </CardContent>
        </Card>
    </SwiperSlide>
    ))}
 </Swiper>
 </Container>
)
}

export default Projects;