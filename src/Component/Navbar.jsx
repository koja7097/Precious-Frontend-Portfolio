import {AppBar, Toolbar,Typography,
   Button, IconButton, Drawer, List, ListItem, ListItemButton, ListItemText, Box} from "@mui/material";
import { Brightness4, Brightness7, Menu } from "@mui/icons-material";
import { useState } from "react";


const Navbar = ({mode, setMode} ) => {

  const [open, setOpen] = useState(false);

  const toggleDrawer = (state) => () => {
    setOpen(state);
  };

  const navItem = [
    {label: "Projects", href: "#project"},
    {label: "Skills", href: "#skills"},
    {label: "Testimonials", href: "#testimonial"},
    {label: "Contact", href: "#contact"},
  ]


 return (
  <>
 <AppBar
 position="sticky"
 color="transparent"
 elevation={0}
 sx={{backdropFilter: 'blur(8px)'}}
 >
  <Toolbar sx={{justifyContent: "space-between"}}>
    {/* Logo */}
    <Typography
    variant="h6"
    sx={{fontSize: {xs: "1.2rem", md: "1.5rem"}, fontWeight: "bold"}}
    >
      Precious.
    </Typography>

    {/* Desktop Nav */}
    <Box sx={{display: {xs: "none", md: "flex"}, alignItems: "center"}}
    >
      {navItem.map((item)=> (
        <Button key={item.label} color="inherit" href={item.href}>
          {item.label}
        </Button>
      ))}
      <IconButton
      onClick={() => setMode(mode === "light" ? "dark" : "light")}
      color="inherit"
      >
        {mode === "light" ? <Brightness4/> : <Brightness7/>}
      </IconButton>
     </Box>
     <Box sx={{display: {xs: "flex", md: "none"}, alignItems: "center"}}>
      <IconButton
      onClick={() => setMode(mode === "light" ? "dark" : "light")}
      color="inherit"
      sx={{mr: 1}}>
        {mode === "light" ? <Brightness4/> : <Brightness7/>}
      </IconButton>
      <IconButton onClick={toggleDrawer(true)}
      color="inherit">
        <Menu/>
      </IconButton>
    </Box>
  </Toolbar>
 </AppBar>

 {/* Mobile Drawer */}
 <Drawer anchor="right" open={open} onClose={toggleDrawer(false)}>
 <Box sx={{width: 250}} role="presentation"
 onClick={toggleDrawer(false)}>
 <List>
  {navItem.map((item)=> (
    <ListItem key={item.label} disablePadding>
      <ListItemButton component="a" href={item.href}>
        <ListItemText primary={item.label}/>
      </ListItemButton>
    </ListItem>
  ))}
 </List>
 </Box>
 </Drawer>
  </>

 )
}

export default Navbar;