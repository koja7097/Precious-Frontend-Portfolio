
import Particles from "react-tsparticles";

function ParticlesBg(){
    return(
        <Particles
        options={{background: {color: "transparent"},
       particles: {
        number: {value: 40},
        size: {value: 2},
        move: {speed: 1},
        links: {enable: true, color: "#673ab7"},
       },
    }}
    style={{position: "absolute", top: 0, left: 0, width: "100%", height: "100%"}}
    />
    )
}
export default ParticlesBg;
