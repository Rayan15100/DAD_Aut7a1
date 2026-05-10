// NUEVO COMPONENTE: XrEsfera.jsx
import { OrbitControls } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

function XrEsfera() {
    // Referencia a nuestra nueva figura 3D
    const sphereRef = useRef();
    
    // Hacemos que la esfera rote en el eje X e Y para que se note el movimiento
    useFrame((state, delta) => {
        sphereRef.current.rotation.y += delta;
        sphereRef.current.rotation.x += delta;
    });

    return (
        <>
            <OrbitControls />
            <ambientLight />
            {/* Dibujamos una esfera en lugar de un cubo */}
            <mesh ref={sphereRef} position={[0, 0, -5]}>
                {/* args: radio, segmentos horizontales, segmentos verticales */}
                <sphereGeometry args={[1.5, 32, 32]}/>
                {/* Le ponemos un color diferente, por ejemplo cyan */}
                <meshStandardMaterial color='cyan' wireframe={true} /> 
                {/* Le he puesto wireframe=true para que la esfera parezca una red y se note cómo gira, 
                    si prefieres una bola sólida quítale el wireframe */}
            </mesh>
        </>
    )
}

export default XrEsfera;