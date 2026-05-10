import { useLoader } from '@react-three/fiber';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { OrbitControls } from "@react-three/drei";

export default function XrModelo() {
    // Carga el modelo desde la carpeta public 
    // Si tu modelo termina en .glb, cambia la extensión aquí abajo
    const glb = useLoader(GLTFLoader, '/modelo.glb');
    
    return (
        <>
            <OrbitControls />
            <ambientLight intensity={1.5} />
            <directionalLight position={[10, 10, 10]} intensity={2} />
            {/* Renderiza el modelo 3D */}
            <primitive object={glb.scene} position={[0, 0, -5]} scale={[1, 1, 1]} />
        </>
    );
}