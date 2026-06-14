import { useEffect, useState } from 'react'
import { supabase } from '../supabase'

function Reportes() {
  const [librosAutor, setLibrosAutor] = useState([])
  const [prestamosUsuario, setPrestamosUsuario] = useState([])
  const [multasUsuario, setMultasUsuario] = useState([])

  useEffect(() => {
    obtenerLibrosAutor()
    obtenerPrestamosUsuario()
    obtenerMultasUsuario()
  }, [])

  async function obtenerLibrosAutor() {
    const { data } = await supabase
      .from('libros')
      .select(`
        titulo,
        autores(nombre)
      `)

    setLibrosAutor(data || [])
  }

  async function obtenerPrestamosUsuario() {
    const { data } = await supabase
      .from('prestamos')
      .select(`
        fecha_prestamo,
        fecha_devolucion,
        usuarios(nombre)
      `)

    setPrestamosUsuario(data || [])
  }

  async function obtenerMultasUsuario() {
    const { data } = await supabase
      .from('multas')
      .select(`
        monto,
        estado,
        prestamos(
          usuarios(nombre)
        )
      `)

    setMultasUsuario(data || [])
  }

  return (
    <div>
      <h2>Reportes</h2>

      <hr />

      <h3>Reporte 1: Libros por Autor</h3>

      {librosAutor.map((libro, index) => (
        <div key={index}>
          {libro.titulo} - {libro.autores?.nombre}
        </div>
      ))}

      <hr />

      <h3>Reporte 2: Préstamos por Usuario</h3>

      {prestamosUsuario.map((p, index) => (
        <div key={index}>
          {p.usuarios?.nombre} | {p.fecha_prestamo} | {p.fecha_devolucion}
        </div>
      ))}

      <hr />

      <h3>Reporte 3: Multas por Usuario</h3>

      {multasUsuario.map((m, index) => (
        <div key={index}>
          {m.prestamos?.usuarios?.nombre} | Bs. {m.monto} | {m.estado}
        </div>
      ))}
    </div>
  )
}

export default Reportes