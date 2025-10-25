import './App.css'
import Header from "./components/Header.jsx"
import Footer from "./components/Footer.jsx"
import Boton from './components/Boton.jsx'
import Formulario from './components/Formulario.jsx'
import Carrito from './components/Carrito.jsx'
import { Clicker } from './Clase-5/Clicker.jsx'
import { Productos } from './Clase-5/Productos.jsx'
import { Routes, Route } from 'react-router-dom'
import Inicio from './Clase 6/inicio.jsx'
import Contacto from './Clase 6/Contacto.jsx'
import DetalleProducto from './Clase 6/DetalleProducto.jsx'




function App() {

  return (
    <>
      <Header />
     {/*  <Carrito /> */}

      <Routes>
        <Route path={'/'} element={<Inicio />} />
        <Route path={'/Contacto'} element={<Contacto />} />
        <Route path={'/producto/:id'} element={<DetalleProducto />} />
        <Route path={'/Carrito'} element={<Carrito />} />

      </Routes>

      <Footer />

    </>


  )
}

export default App
