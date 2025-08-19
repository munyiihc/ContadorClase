import React, { useState, useEffect, useRef } from "react";               // Importa React y hooks necesarios
import SecondsCounter from "./components/SecondsCounter";                 // Importa el componente de contador de segundos
import Controls from "./components/Controls";                             // Importa el componente de controles
import CustomAlert from "./components/CustomAlert";                       // Importa el componente de alerta personalizada

export default function App() {                                            // Componente principal de la aplicación
  const [seconds, setSeconds] = useState(0);                               // Estado para almacenar los segundos del contador
  const [isRunning, setIsRunning] = useState(true);                        // Estado para controlar si el contador está en ejecución
  const [alertMessage, setAlertMessage] = useState("");                    // Estado para almacenar el mensaje de alerta
  const [alertVisible, setAlertVisible] = useState(false);                 // Estado para controlar la visibilidad de la alerta
  const [countdownValue, setCountdownValue] = useState(10);                // Estado para almacenar el valor de la cuenta regresiva
  const [alarmTime, setAlarmTime] = useState(10);                          // Estado para almacenar el tiempo de alarma
  const [isCountdown, setIsCountdown] = useState(false);                   // Estado para controlar si se está en modo cuenta regresiva
  const intervalRef = useRef(null);                                        // Referencia para almacenar el ID del intervalo

  // Contador principal
  useEffect(() => {                                                       // Efecto para manejar el contador
    clearInterval(intervalRef.current);                                   // Limpia el intervalo anterior si existe
    intervalRef.current = setInterval(() => {                             // Configura un nuevo intervalo
      setSeconds(prev => {                                                // Actualiza los segundos
        if (!isRunning) return prev;                                      // Si no está en ejecución, retorna el valor anterior
        if (isCountdown) return prev > 0 ? prev - 1 : 0;                  // Si está en modo cuenta regresiva, decrementa hasta 0
        return prev + 1;                                                  // Si no está en modo cuenta regresiva, incrementa
      });                                                                 
    }, 1000);                                                             // Ejecuta cada segundo

    return () => clearInterval(intervalRef.current);                      // Limpia el intervalo al desmontar el componente
  }, [isRunning, isCountdown]);                                           // Dependencias: se ejecuta cuando cambia isRunning o isCountdown

  // Alertas dinámicas
  useEffect(() => {                                                      // Efecto para manejar las alertas
    if (seconds === alarmTime && isRunning) {                            // Si los segundos alcanzan el tiempo de alarma y está en ejecución
      setAlertMessage(`⏰ ¡Se alcanzó el tiempo: ${alarmTime}!`);        // Configura el mensaje de alerta
      setAlertVisible(true);                                             // Muestra la alerta
    }
    if (seconds === 0 && isCountdown && isRunning) {                      // Si los segundos llegan a 0 en modo cuenta regresiva y está en ejecución
      setAlertMessage("⚡ ¡El contador llegó a cero! ⚡");               // Configura el mensaje de alerta
      setAlertVisible(true);                                             // Muestra la alerta
    }
  }, [seconds, alarmTime, isCountdown, isRunning]);                      // Dependencias: se ejecuta cuando cambian seconds, alarmTime, isCountdown o isRunning

  // Auto-cierre de alerta
  useEffect(() => {                                                       // Efecto para manejar el auto-cierre de la alerta
    if (alertVisible) {                                                   // Si la alerta está visible
      const timeout = setTimeout(() => setAlertVisible(false), 3000);     // Cierra la alerta después de 3 segundos
      return () => clearTimeout(timeout);                                 // Limpia el timeout al desmontar el componente o al cambiar alertVisible
    }
  }, [alertVisible]);                                                      // Dependencia: se ejecuta cuando cambia alertVisible

  const handleStart = () => setIsRunning(true);                            // Maneja el inicio del contador
  const handleStop = () => setIsRunning(false);                            // Maneja la pausa del contador
  const handleReset = () => {                                              // Maneja el reinicio del contador
    setSeconds(0);                                                         // Resetea los segundos a 0
    setIsRunning(false);                                                   // Detiene el contador
    setAlertVisible(false);                                                // Oculta la alerta
    setIsCountdown(false);                                                 // Asegura que no esté en modo cuenta regresiva
  };
  const handleCountdown = () => {                                          // Maneja el inicio de la cuenta regresiva
    setSeconds(countdownValue);                                            // Resetea los segundos al valor de la cuenta regresiva
    setIsCountdown(true);                                                  // Activa el modo cuenta regresiva
    setIsRunning(true);                                                    // Inicia el contador
  };

  return (                         // Renderiza el componente principal
    <div style={{                  // Estilos en línea para el contenedor principal
      display: "flex",             // Configura el contenedor como flexbox                            
      flexDirection: "column",     // Configura la dirección del flexbox a columna
      justifyContent: "center",    // Centra el contenido verticalmente
      alignItems: "center",        // Centra el contenido horizontalmente
      minHeight: "100vh",          // Asegura que el contenedor ocupe toda la altura de la ventana
      padding: "1rem 2rem",        // Añade un padding alrededor del contenido
      position: "relative",        // Posiciona el contenedor de forma relativa
      textAlign: "center"          // Centra el texto dentro del contenedor
    }}>
      <h1 style={{ fontSize:"2.5rem", fontWeight:"700", marginBottom:"2rem" }}>     
        ✨ Contador ✨ 
      </h1>                                         {/* Título del contador con estilos personalizados */}

      <SecondsCounter seconds={seconds} />          {/* Componente que muestra el contador de segundos */}

      <div style={{ marginTop:"2rem" }}>            {/* Contenedor para los controles y entradas */}
        <label>
          ⏳ Tiempo cuenta regresiva:{" "}          {/* Etiqueta para el input de cuenta regresiva */}
          <input
            type="number"                                              // Tipo de input para la cuenta regresiva
            value={countdownValue}                                     // Valor del input de cuenta regresiva                                      
            onChange={e => setCountdownValue(Number(e.target.value))}  // Actualiza el valor de la cuenta regresiva al cambiar el input 
            style={{ width:"4rem", textAlign:"center"}}                // Estilos para el input de cuenta regresiva
          />
        </label>                                                       {/* Input para establecer el valor de la cuenta regresiva */}
        <br/>
        <label style={{ marginTop:"0.5rem", display:"block" }}>        {/* Etiqueta para el input de tiempo de alarma */}
          🔔 Tiempo alarma:{" "}                                       
          <input
            type="number"                                                 // Tipo de input para el tiempo de alarma
            value={alarmTime}                                             // Valor del input de tiempo de alarma
            onChange={e => setAlarmTime(Number(e.target.value))}          // Actualiza el valor del tiempo de alarma al cambiar el input
            style={{ width:"4rem", textAlign:"center" }}                  // Estilos para el input de tiempo de alarma
          />
        </label>                                      {/* Input para establecer el tiempo de alarma */}
      </div>

      <Controls
        onStart={handleStart}                        // Función para iniciar el contador
        onStop={handleStop}                          // Función para detener el contador  
        onReset={handleReset}                        // Función para reiniciar el contador
        onCountdown={handleCountdown}                // Función para iniciar la cuenta regresiva
      />                                             {/* Componente de controles con funciones para iniciar, detener, reiniciar y activar la cuenta regresiva */}

      <CustomAlert
        open={alertVisible}                           // Prop para controlar la visibilidad de la alerta
        onClose={() => setAlertVisible(false)}        // Función para cerrar la alerta
        message={alertMessage}                        // Mensaje de alerta que se muestra dentro del contenedor
      />                                              {/* Componente de alerta personalizada que muestra mensajes de alerta dinámicos */}

      {/* Fondo dinámico */}
      <div id="background" style={{ position:"absolute", width:"100%", height:"100%", top:0, left:0, overflow:"hidden", zIndex:-1 }}>    {/* Contenedor para el fondo dinámico con líneas y geometrías */}
        {Array.from({length:10}).map((_,i) => (                              // Mapea para crear líneas en el fondo
          <div key={i} className="line" style={{left:`${i*10}%`}} />         // Mapea para crear líneas en el fondo 
        ))}
        {Array.from({length:10}).map((_,i) => (              // Mapea para crear líneas y geometrías en el fondo
          <div key={`g${i}`} className="geometry" style={{   // Estilos para las geometrías del fondo
            left:`${Math.random()*100}%`,                    // Posición aleatoria horizontal
            top:`${Math.random()*100}%`                      // Posición aleatoria vertical
          }} />
        ))}
      </div>                                        {/* Contenedor para el fondo dinámico con líneas y geometrías */}
    </div>
  );
}
