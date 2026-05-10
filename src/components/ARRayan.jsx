import React from 'react';
import Dashboard from './Dashboard';
import { Canvas } from "@react-three/fiber";
import { ARButton, XR } from "@react-three/xr";
import XrModelo from './ar/XrModelo';

function ARRayan() {
    return (
        <>
            <Dashboard />
            <div style={{ textAlign: 'center', marginTop: '20px' }}>
                <h2>Modelo 3D de Rayan en Realidad Aumentada</h2>
                <ARButton />
            </div>
            <Canvas style={{ height: '80vh' }}>
                <XR>
                    <XrModelo />
                </XR>
            </Canvas>
        </>
    );
}

export default ARRayan;