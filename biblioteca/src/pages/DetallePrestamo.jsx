import { useEffect, useState } from 'react'
import { supabase } from '../supabase'

function DetallePrestamo() {
  const [prestamos, setPrestamos] = useState([])
  const [libros, setLibros] = useState([])
  const [detalles, setDetalles] = useState([])

  const [prestamo, setPrestamo] = useState('')
  const [libro, setLibro] = useState('')
  const [cantidad, setCantidad] = useState(1)

  useEffect(() => {
    obtenerPrestamos()
    obtenerLibros()
    obtenerDetalles()
  }, [])

  async function obtenerPrestamos() {
    const { data } = await supabase.from('prestamos').select('*')
    setPrestamos(data || [])
  }

  async function obtenerLibros() {
    const { data } = await supabase.from('libros').select('*')
    setLibros(data || [])
  }

  async function obtenerDetalles() {
    const { data } = await supabase.from('detalle_prestamo').select('*')
    setDetalles(data || [])
  }

  async function guardarDetalle() {
    const { error } = await supabase
      .from('detalle_prestamo')
      .insert([
        {
          id_prestamo: prestamo,
          id_libro: libro,
          cantidad: cantidad
        }
      ])

    if (error) {
      alert(error.message)
      return
    }

    obtenerDetalles()
  }

  return (
    <div>
      <h2>Detalle Préstamo</h2>

      <select onChange={(e) => setPrestamo(e.target.value)}>
        <option>Seleccione Préstamo</option>
        {prestamos.map((p) => (
          <option key={p.id_prestamo} value={p.id_prestamo}>
            {p.id_prestamo}
          </option>
        ))}
      </select>

      <br /><br />

      <select onChange={(e) => setLibro(e.target.value)}>
        <option>Seleccione Libro</option>
        {libros.map((l) => (
          <option key={l.id_libro} value={l.id_libro}>
            {l.titulo}
          </option>
        ))}
      </select>

      <br /><br />

      <input
        type="number"
        placeholder="Cantidad"
        value={cantidad}
        onChange={(e) => setCantidad(e.target.value)}
      />

      <br /><br />

      <button onClick={guardarDetalle}>
        Guardar
      </button>

      <hr />

      {detalles.map((d) => (
        <div key={d.id_detalle}>
          Detalle #{d.id_detalle}
        </div>
      ))}
    </div>
  )
}

export default DetallePrestamo