import React from "react";

export default function SecondsCounter({ seconds }) {               {/* Componente que muestra el contador de segundos */}
  const digits = String(seconds).padStart(5, "0").split("");        {/* Convierte los segundos a una cadena de 5 dígitos, rellenando con ceros a la izquierda */}

  return (                                                          
    <div className="flip-container">                                        {/* Contenedor para los dígitos del contador */}
      {digits.map((digit, i) => (                                           // Mapea cada dígito a un elemento visual 
        <div key={i} className="flip-digit"><span>{digit}</span></div>      // Cada dígito se muestra dentro de un div con clase flip-digit
      ))}
    </div>
  );
}
