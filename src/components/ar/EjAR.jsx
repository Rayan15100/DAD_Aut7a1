EjAR.jsx
import { Canvas } from "@react-three/fiber";
// Importamos nuestro nuevo componente
import XrEsfera from './XrEsfera'; 
import { ARButton, XR } from "@react-three/xr";

function EjAR(){
    return(
        <>
            <ARButton/>
            <Canvas>
                <XR>
                    {/* Llamamos a la esfera en lugar del cubo */}
                    <XrEsfera />
                </XR>
            </Canvas>
        </>
    )
}

export default EjAR;