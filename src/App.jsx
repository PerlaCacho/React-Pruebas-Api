import { useState } from 'react'
import { Usuarios } from './pages/ListaUsuarios'
import { Inicio } from './pages/Inicio'
import { Productos } from './pages/Productos'
import { AcercaDe } from './components/AcercaDe' 
import { Route, Routes, Link } from 'react-router-dom'
import { Tiempo } from './components/Tiempo'
import { Divisa } from './components/Divisa'

function App() {

  return (
 <>
    
      <Routes>
        <Route path='/' element={<Inicio/>} />
        <Route path='/clientes' element={<Usuarios/>} />
        <Route path='/productos' element={<Productos/>} />
        <Route path='/tiempo' element={<Tiempo/>} />
        <Route path='/divisa' element={<Divisa/>} />
        <Route path='/acercaDe' element={<AcercaDe/>} />
      </Routes>

  <nav className="navbar navbar-expand-lg navbar-dark fixed-top shadow-sm" style={{ backgroundColor: '#6F4E37' }}>
    <div className="container">
      <Link className="navbar-brand fw-bold d-flex align-items-center gap-2" to={"/"}>
        <img 
          src="https://cdn-icons-png.flaticon.com/512/1163/1163661.png" 
          alt="Logo" 
          width="32" 
          height="32" 
        />
        Mi WebApp - Perla Cacho
      </Link>
      <button 
        className="navbar-toggler" 
        type="button" 
        data-bs-toggle="collapse" 
        data-bs-target="#navbarNavAltMarkup"
        aria-controls="navbarNavAltMarkup" 
        aria-expanded="false" 
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

        <div className="collapse navbar-collapse justify-content-end" id="navbarNavAltMarkup">
          <div className="navbar-nav">
            <Link className="nav-link text-white" to={"/"}>Inicio</Link>
            <Link className="nav-link text-white" to={"/clientes"}>Clientes</Link>
            <Link className="nav-link text-white" to={"/productos"}>Productos</Link>
            <Link className="nav-link text-white" to={"/acercaDe"}>AcercaDe</Link>
            <Link className="nav-link text-white" to={"/tiempo"}>Tiempo</Link>
            <Link className="nav-link text-white" to={"/divisa"}>Divisa</Link>
          </div>
        </div>
      </div>
    </nav>

</>
  )
}

export default App
