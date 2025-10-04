import { StrictMode , useState} from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {CssBaseline, ThemeProvider} from "@mui/material";
import {getTheme} from "./Theme.jsx";


function Main() {
  const [mode, setMode] = useState("light");
  const theme = getTheme(mode);

 
  return(
    <ThemeProvider theme={theme}>
    <CssBaseline/>
     <App  mode={mode} setMode={setMode}/>
   </ThemeProvider>
  );
}


createRoot(document.getElementById('root')).render(
  <StrictMode>
 <Main/>
  </StrictMode>,
)
