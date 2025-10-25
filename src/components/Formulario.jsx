import { useState } from "react";

const Formulario = () => {

    const [nombre, setNombre] = useState('');

    const manejarEnvio = (evento) => {
        evento.preventDefault();
        alert(`Enviaste el Form: ${nombre}`)
    }
    return (
        <form onSubmit={manejarEnvio}>
            <input type="text"
                value={nombre}
                onChange={evento => setNombre(evento.target.value)} />
            <button type="submit">Enviar</button>
        </form>
    )

}
export default Formulario;