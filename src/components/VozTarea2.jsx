import React, { useState } from 'react';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
import Dashboard from './Dashboard';

const VozTarea2 = () => {
  // Estado para guardar la posición de mi figura en la pantalla
  // Utilizo porcentajes (50, 50) para que empiece exactamente en el centro
  const [position, setPosition] = useState({ top: 50, left: 50 });

  // Defino la lista de comandos de voz y lo que hacen
  // matchInterim: true hace que reaccione AL INSTANTE mientras hablo
  // Múltiples opciones y asteriscos por si entiende la palabra con espacios o puntos
  const commands = [
    {
      command: ['arriba', 'sube', '*arriba*'],
      matchInterim: true,
      callback: () => setPosition(prev => ({ ...prev, top: Math.max(prev.top - 15, 5) }))
    },
    {
      command: ['abajo', 'baja', '*abajo*'],
      matchInterim: true,
      callback: () => setPosition(prev => ({ ...prev, top: Math.min(prev.top + 15, 95) }))
    },
    {
      command: ['izquierda', '*izquierda*'],
      matchInterim: true,
      callback: () => setPosition(prev => ({ ...prev, left: Math.max(prev.left - 15, 5) }))
    },
    {
      command: ['derecha', '*derecha*'],
      matchInterim: true,
      callback: () => setPosition(prev => ({ ...prev, left: Math.min(prev.left + 15, 95) }))
    },
    {
      command: ['centro', 'medio', '*centro*'],
      matchInterim: true,
      callback: () => setPosition({ top: 50, left: 50 })
    }
  ];

  // Configuro el hook de reconocimiento de voz con mis comandos
  const { transcript, listening, browserSupportsSpeechRecognition } = useSpeechRecognition({ commands });

  if (!browserSupportsSpeechRecognition) {
    return <span>Tu navegador no soporta reconocimiento de voz. Usa Chrome preferiblemente.</span>;
  }

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Dashboard />
      
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h2>Tarea 2: Mover un círculo por comandos de voz</h2>
        <p>Micrófono: {listening ? 'Escuchando...' : 'Apagado'}</p>
        
        {/* Botones para encender y apagar el micrófono en español de España para mejor reconocimiento */}
        <button onClick={() => SpeechRecognition.startListening({ continuous: true, language: 'es-ES' })}>
          Activar Micrófono
        </button>
        <button onClick={SpeechRecognition.stopListening} style={{ marginLeft: '10px' }}>
          Desactivar Micrófono
        </button>
        
        <p><strong>Lo que has dicho:</strong> {transcript}</p>
        <p><i>Prueba a decir: "arriba", "abajo", "izquierda", "derecha", "centro"</i></p>
      </div>

      {/* Contenedor gris donde se moverá la figura */}
      <div style={{ flex: 1, position: 'relative', backgroundColor: '#e0e0e0', overflow: 'hidden' }}>
        
        {/* Esta es la figura (el círculo) que se mueve con mis variables de estado */}
        <div style={{
          position: 'absolute',
          top: `${position.top}%`,
          left: `${position.left}%`,
          transform: 'translate(-50%, -50%)',
          width: '80px',
          height: '80px',
          backgroundColor: '#ff4757', // Un rojo bonito
          borderRadius: '50%', // Esto lo hace redondo
          transition: 'all 0.15s ease-out', // Transición mucho más rápida (0.15s) para que se mienta rápido
          boxShadow: '0 4px 8px rgba(0,0,0,0.2)'
        }}></div>
      </div>
    </div>
  );
};

export default VozTarea2;