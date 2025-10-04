import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
    resources: {
        en: {
            translation: {
                "3dSection": {title: "3D Portfolio Showcase"},
                "language": {label: "Choose Language"},
                "chatbot": {
                    title:  "Chatbot",
                    welcome: "Hello! Ask me about my Projects and Skills ",
                    response: "Sure! I have Built amazing React Projects",
                    askProjects: "Project",
                    askSkills: "Skills",
                },
            },
        },
       es: {
            translation: {
                "3dSection": {title: "Portafolio 3D"},
                "language": {label: "Seleccionar idioma:"},
                "chatbot": {
                    title:  "Assistente",
                    welcome: "Hola! Preguntame sobre mis proyectos o habilidades! ",
                    response: "Claro! He construido proyectos increibles en React",
                    askProjects: "Proyectos",
                    askSkills: "Habilidades",
                },
            },
       },
    },
    Ing: "en",
    fallbackLng: "en",
    interpolation: {escapeValue: false},
});
export default i18n;