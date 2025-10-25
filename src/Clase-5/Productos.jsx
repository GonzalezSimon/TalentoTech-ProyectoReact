import { useEffect, useState } from "react";

export const Productos = () => {
    const [productos, setProducto] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch(`https://fakestoreapi.com/products/`)
            .then(respuesta => respuesta.json())
            .then(datos => {
                setProducto(datos);
                setCargando(false)
            })
            .catch(error => {
                console.log(error);
                setError('Error al cargar productos');
                setCargando(false);
            })

    }, [])

    if (cargando)
        return <p>Estamos cargando tus productos...</p>

    if (error)
        return <p>{error}</p>
    return (
        <>
            <h2>Productos por API</h2>
            <hr />
            <ul style={{
                listStyle: 'none'}}>
            {productos.map(productos => (
                <li key={productos.id} style={{ paddingRight: "50px" }}>

                    <img src={productos.image} alt={productos.title} width={100} height={100} /><br />
                    <br /> {productos.title} <br />
                    <p style={{ color: "#54e428ff" }}>${productos.price}</p><hr />
                </li>

            ))}
        </ul >
        </>
    )
}