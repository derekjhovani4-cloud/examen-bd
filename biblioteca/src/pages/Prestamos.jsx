import { useEffect, useState } from 'react'
import { supabase } from '../supabase'

function Prestamos() {
  const [usuarios, setUsuarios] = useState([])
  const [prestamos, setPrestamos] = useState([])

  const [usuario, setUsuario] = useState('')
  const [fechaPrestamo, setFechaPrestamo] = useState('')
  const [fechaDevolucion, setFechaDevolucion] = useState('')

  useEffect(() => {
    obtenerUsuarios()
    obtenerPrestamos()
  }, [])

  async function obtenerUsuarios() {
    const { data } = await supabase
      .from('usuarios')
      .select('*')

    setUsuarios(data || [])
  }

  async function obtenerPrestamos() {
    const { data } = await supabase
      .from('prestamos')
      .select('*')

    setPrestamos(data || [])
  }

  async function agregarPrestamo() {
    const { error } = await supabase
      .from('prestamos')
      .insert([
        {
          id_usuario: usuario,
          fecha_prestamo: fechaPrestamo,
          fecha_devolucion: fechaDevolucion
        }
      ])

    if (error) {
      alert(error.message)
      return
    }

    setUsuario('')
    setFechaPrestamo('')
    setFechaDevolucion('')

    obtenerPrestamos()
  }

  return (
    <div>
      <h2>Préstamos</h2>

      <select
        value={usuario}
        onChange={(e) => setUsuario(e.target.value)}
      >
        <option value="">Seleccione Usuario</option>

        {usuarios.map((u) => (
          <option
            key={u.id_usuario}
            value={u.id_usuario}
          >
            {u.nombre}
          </option>
        ))}
      </select>

      <br /><br />

      <input
        type="date"
        value={fechaPrestamo}
        onChange={(e) => setFechaPrestamo(e.target.value)}
      />

      <br /><br />

      <input
        type="date"
        value={fechaDevolucion}
        onChange={(e) => setFechaDevolucion(e.target.value)}
      />

      <br /><br />

      <button onClick={agregarPrestamo}>
        Guardar
      </button>

      <hr />

      {prestamos.map((p) => (
        <div key={p.id_prestamo}>
          Préstamo #{p.id_prestamo}
        </div>
      ))}
    </div>
  )
}

export default Prestamos