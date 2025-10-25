import { useState } from "react";
const Boton = () => {
    const [contador,setContador]= useState(0);
    return(
        <>
        <h1>{contador}</h1>
        <button onClick={() => setContador(contador +1)}> Sumar </button>
         <button onClick={() => setContador(contador -1)}> Restar </button>
          <button onClick={() => setContador(0)}> Reset </button>
        </>
    )
}
export default Boton;