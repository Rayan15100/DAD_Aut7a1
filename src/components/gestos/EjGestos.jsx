import Webcam from "react-webcam";
import { useRef, useState, useEffect } from "react";
import * as handTrack from 'handtrackjs';
// Mantengo los comentarios exactos de la profesora
import Texto from './Texto'

export default function EjGestos() {
  // Estado para el color de fondo
  const [bgColor, setBgColor] = useState('pink');

  const webcamRef = useRef(null);
  const canvasRef = useRef(null);

  const defaultParams = {
    flipHorizontal: false,
    outputStride: 16,
    imageScaleFactor: 1,
    maxNumBoxes: 20,
    iouThreshold: 0.2,
    scoreThreshold: 0.6,
    modelType: "ssd320fpnlite",
    modelSize: "large",
    bboxLineWidth: "2",
    fontSize: 17,
  };

  const runHandtrack = async () => {
    const model = await handTrack.load(defaultParams);
    console.log("Model loaded");
    // Bajamos el tiempo a 500ms (medio segundo) para que responda rápido
    setInterval(() => {
      runDetection(model);
    }, 500);
  };

  const runDetection = async (model) => {
    if (
      typeof webcamRef.current !== "undefined" &&
      webcamRef.current !== null &&
      webcamRef.current.video.readyState === 4
    ) {
      const video = webcamRef.current.video;
      const videoWidth = webcamRef.current.video.videoWidth;
      const videoHeight = webcamRef.current.video.videoHeight;

      webcamRef.current.video.width = videoWidth;
      webcamRef.current.video.height = videoHeight;

      canvasRef.current.width = videoWidth;
      canvasRef.current.height = videoHeight;

      // Make Detections
      const predictions = await model.detect(video);
      
      // ARREGLO: Buscamos si en la lista de cosas que ve la cámara hay algún "point" (dedo apuntando)
      const isPointing = predictions.some(prediction => prediction.label === "point");
      const isOpen = predictions.some(prediction => prediction.label === "open");
      const isClosed = predictions.some(prediction => prediction.label === "closed");

      // Si detecta el dedo apuntando, cambia a azul. Si no, vuelve a rosa.
      if (isPointing) {
        setBgColor('lightblue');
      } else {
        setBgColor('pink');
      }

      // Mantenemos la lógica original para scroll
      if (isOpen) {
        console.log("scrolling down");
        window.scrollBy(0, window.innerHeight);
      } else if (isClosed) {
        console.log("scrolling up");
        window.scrollBy(0, -window.innerHeight);
      }
    }
  };

  // Ejecutamos la cámara al cargar la página
  useEffect(() => {
    runHandtrack();
  }, []);

  return (
    <>
      {/* Aplicamos el color de fondo aquí */}
      <div style={{
        alignItems: 'center',
        display: 'flex',
        backgroundColor: bgColor,
        flexDirection: 'column',
        minHeight: '100vh',
        transition: 'background-color 0.3s ease' // Transición suave
      }}>
        <div>
          <h3> Ejemplo Detección Gestos Mano: abierta, cerrada y apuntar </h3>
          <p> Tienes que conceder acceso a la webcam </p>
        </div>
        <div>
          <Webcam
            ref={webcamRef}
            style={{ width: 100, height: 100 }}
          />
          <canvas
            ref={canvasRef}
            style={{ width: 100, height: 100 }}
          />
        </div>
      </div>

      <Texto />
    </>
  );
}