import { Container, TextField, Button, Stack, Typography } from "@mui/material";


const Contact = () => {

    return(
    <Container id="contact" maxWidth="sm" sx={{py: 8}}>
        <Typography
        variant="h4"
        gutterBottom
        textAlign="center"
        sx={{fontSize: {xs: "1.8rem", md: "2.2rem"}}}
        >
            Contact Me
        </Typography>
        <form>
       <Stack spacing={2}>
        <TextField label="Name" name="name" fullWidth required/>
        <TextField label="Email" name="email" type="email" fullWidth required/>
        <TextField label="Message" name="message" multiline rows={4} fullWidth required/>
        <Button type="submit" variant="contained"
        color="primary" size="large">
            Send
        </Button>
       </Stack>
        </form>
    </Container>
    )
}
export default Contact;