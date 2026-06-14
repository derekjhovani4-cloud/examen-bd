import { Routes, Route, Link } from 'react-router-dom'

import Usuarios from './pages/Usuarios'
import Autores from './pages/Autores'
import Categorias from './pages/Categorias'
import Editoriales from './pages/Editoriales'
import Libros from './pages/Libros'
import Prestamos from './pages/Prestamos'
import DetallePrestamo from './pages/DetallePrestamo'
import Multas from './pages/Multas'
import Reportes from './pages/Reportes'

function App() {
  return (
    <div>
      <h1>Sistema Biblioteca</h1>

      <nav>
        <Link to="/">Usuarios</Link> |{" "}
        <Link to="/autores">Autores</Link> |{" "}
        <Link to="/categorias">Categorías</Link> |{" "}
        <Link to="/editoriales">Editoriales</Link> |{" "}
        <Link to="/libros">Libros</Link> |{" "}
        <Link to="/prestamos">Préstamos</Link> |{" "}
        <Link to="/detalle-prestamo">Detalle Préstamo</Link> |{" "}
        <Link to="/multas">Multas</Link>
        <Link to="/reportes">Reportes</Link>
      </nav>

      <hr />

      <Routes>
        <Route path="/" element={<Usuarios />} />
        <Route path="/autores" element={<Autores />} />
        <Route path="/categorias" element={<Categorias />} />
        <Route path="/editoriales" element={<Editoriales />} />
        <Route path="/libros" element={<Libros />} />
        <Route path="/prestamos" element={<Prestamos />} />
        <Route path="/detalle-prestamo" element={<DetallePrestamo />} />
        <Route path="/multas" element={<Multas />} />
        <Route path="/reportes" element={<Reportes />} />
      </Routes>
    </div>
  )
}

export default App