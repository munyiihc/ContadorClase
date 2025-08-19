import React from "react";

export default function CustomAlert({ open, onClose, message }) {            {/* Componente de alerta personalizada que muestra mensajes de alerta dinámicos */}
  if (!open) return null;                                                    // Si la alerta no está abierta, no renderiza nada
  return (                                                                   
    <div className="alert-container" onClick={onClose}>                      {/* Contenedor de la alerta que cierra al hacer clic */}
      {message}                                                              {/* Mensaje de alerta que se muestra dentro del contenedor */}
    </div>
  );
}
