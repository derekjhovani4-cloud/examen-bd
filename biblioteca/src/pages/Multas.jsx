import { useEffect, useState } from 'react'
import { supabase } from '../supabase'

function Multas() {
  const [prestamos, setPrestamos] = useState([])
  const [multas, setMultas] = useState([])

  const [prestamo, setPrestamo] = useState('')
  const [monto, setMonto] = useState('')
  const [estado, setEstado] = useState('Pendiente')

  useEffect(() => {
    obtenerPrestamos()
    obtenerMultas()
  }, [])

  async function obtenerPrestamos() {
    const { data } = await supabase
      .from('prestamos')
      .select('*')

    setPrestamos(data || [])
  }

  async function obtenerMultas() {
    const { data } = await supabase
      .from('multas')
      .select('*')

    setMultas(data || [])
  }

  async function guardarMulta() {
    const { error } = await supabase
      .from('multas')
      .insert([
        {
          id_prestamo: prestamo,
          monto: monto,
          estado: estado
        }
      ])

    if (error) {
      alert(error.message)
      return
    }

    obtenerMultas()
  }

  return (
    <div>
      <h2>Multas</h2>

      <select onChange={(e) => setPrestamo(e.target.value)}>
        <option>Seleccione Préstamo</option>

        {prestamos.map((p) => (
          <option key={p.id_prestamo} value={p.id_prestamo}>
            {p.id_prestamo}
          </option>
        ))}
      </select>

      <br /><br />

      <input
        type="number"
        placeholder="Monto"
        value={monto}
        onChange={(e) => setMonto(e.target.value)}
      />

      <br /><br />

      <select onChange={(e) => setEstado(e.target.value)}>
        <option>Pendiente</option>
        <option>Pagada</option>
      </select>

      <br /><br />

      <button onClick={guardarMulta}>
        Guardar
      </button>

      <hr />

      {multas.map((m) => (
        <div key={m.id_multa}>
          Multa #{m.id_multa} - {m.estado}
        </div>
      ))}
    </div>
  )
}

export default Multas