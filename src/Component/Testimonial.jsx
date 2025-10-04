import { Container, Typography, Card, CardContent, Avatar } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const testimonials = [
    {name: "Mr Iniobong Eyo",
     text: "Precious is an amazing frontend developer", 
     img:  "https//i.pravatar.cc/150?img=1"
    },
      {name: "Jane Dennis",
     text: "Great communication and Excellent work", 
     img: "/Web3Ladies.png"
    },
      {name: "Alex Fred",
     text: "Highly recommended for any React project!", 
     img:  "/Alex.jpg"
    },
];

function Testimonials () {
    return(
        <Container id="testimonial" maxWidth="lg" sx={{py: 8}}>
            <Typography variant="h4" textAlign="center" gutterBottom data-aos="fade-up">
                Testimonials
            </Typography>

            <Swiper
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{768: {slidesPerView: 2}, 1024: {slidesPerView: 3}}}
            >
                {testimonials.map((t,i)=>(
                    <SwiperSlide key={i}>
                        <Card
                        sx={{textAlign: "center", p: 3}}
                        data-aos="zoom-in"
                        data-aos-delay={i* 50}
                        >
                          <Avatar src={t.img} sx={{width: 80, height: 80, mx: "auto", mb: 2}}/>
                          <CardContent>
                            <Typography variant="body1" gutterBottom>{t.text}</Typography>
                            <Typography variant="subtitle2" color="text.secondary">{t.name}</Typography>
                          </CardContent>

                        </Card>
                    </SwiperSlide>
                ))}
            </Swiper>
        </Container>
    )
}
export default Testimonials;