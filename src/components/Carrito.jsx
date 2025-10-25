import { useState } from "react";

const Carrito = () => {
    const listaProducto = [
        { id: 1, nombre: "Papas", precio: 1500 },
        { id: 2, nombre: "Tomates", precio: 1500 },
        { id: 3, nombre: "Cilantro", precio: 1500 }

    ];
    const [carrito, setCarrito] = useState([]);

    const agregarCarrito = (producto) => {
        setCarrito([...carrito, producto]);
    }
    const vaciarCarrito = () => {
        setCarrito([]);
    }

    return (
        <>
        <div>
            <h2>Productos</h2>
            <ul style={{listStyle:"none" , display:"flex", padding:"100px"}}>
                {listaProducto.map(producto =>
                    <li style={{display:"flex", padding:"10px"}} key={producto.id}>
                        <br />
                        {producto.nombre} <br />
                        {producto.precio}$ <br />
                        <button style={{fontSize:"12px"}} onClick={() => agregarCarrito(producto)}>Agregar</button>
                    </li>
                )}
            </ul>
            <hr />
         </div>
         <div style={{background:"#f1f1"}}>
            <h2>Carrito</h2>
            <button style={{fontSize:"12px"}} onClick={()=> vaciarCarrito()}>Vaciar</button>
            {carrito.map(producto =>
                <p>
                    {producto.nombre} :
                    {producto.precio}$
                </p>
            )}
        </div>
        
        </>

    )

}
export default Carrito;