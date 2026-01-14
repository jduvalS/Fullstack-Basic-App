import { useEffect, useState } from "react";
function App() {
  const [mensaje, setMensaje] = useState("");


  useEffect( ()=> {
    fetch("http://localhost:3001/api/mensaje")
    .then ((response) => response.json())
    .then((data)=> {
      setMensaje(data.mensaje);
    })
    .catch ((error) => {
      console.error("error conneectando con servicio:", error);
    });
  }, []);

  return (
    <dvi>
      <h1>Frontend-Vite+React</h1>
      <p>{mensaje}</p>

    </dvi>
  );
}

export default App
