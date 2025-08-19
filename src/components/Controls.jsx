import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay, faPause, faRotateRight, faBackward} from "@fortawesome/free-solid-svg-icons";

export default function Controls({ onStart, onStop, onReset, onCountdown }) {        {/* Componente de controles con funciones para iniciar, detener, reiniciar y activar la cuenta regresiva */}
  return (
    <div style={{
      display: "flex",            // Utiliza flexbox para alinear los botones
      gap: "1rem",                // Espacio entre los botones
      marginTop: "2rem",          // Margen superior para separar los controles del contador
      flexWrap: "wrap",           // Permite que los botones se ajusten en varias líneas si es necesario
      justifyContent: "center"    // Centra los botones horizontalmente
    }}>
      
      <button onClick={onStart} className="cyber-btn">
        <FontAwesomeIcon icon={faPlay} /> Iniciar
      </button>
      
      <button onClick={onStop} className="cyber-btn">
        <FontAwesomeIcon icon={faPause} /> Pausar
      </button>
      
      <button onClick={onReset} className="cyber-btn">
        <FontAwesomeIcon icon={faRotateRight} /> Reiniciar
      </button>
      
      <button onClick={onCountdown} className="cyber-btn">
        <FontAwesomeIcon icon={faBackward} /> Cuenta Regresiva
      </button>      
    </div>
  );
}
