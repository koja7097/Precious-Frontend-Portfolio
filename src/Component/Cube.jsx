
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";





function Cube () {
    const meshRef = useRef();

useFrame(()=> {
    if(meshRef.current) {
        meshRef.current.rotation.x += 0.01;
        meshRef.current.rotation.y += 0.01;
    }
});


    return (
        <mesh rotation={[0.5, 0.5, 0]}>
            <boxGeometry args={[2,2,2]}/>
            <meshStandardMaterial color="#1976d2"/>
        </mesh>
    );
}

export default Cube;