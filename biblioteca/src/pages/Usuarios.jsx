import { useEffect, useState } from 'react'
import { supabase } from '../supabase'

function Usuarios() {
  const [usuarios, setUsuarios] = useState([])
  const [nombre, setNombre] = useState('')

  useEffect(() => {
    obtenerUsuarios()
  }, [])

  async function obtenerUsuarios() {
    const { data } = await supabase
      .from('usuarios')
      .select('*')

    setUsuarios(data || [])
  }

  async function agregarUsuario() {
    const { error } = await supabase
      .from('usuarios')
      .insert([
        {
          nombre: nombre
        }
      ])

    if (error) {
      alert(error.message)
      return
    }

    setNombre('')
    obtenerUsuarios()
  }

  return (
    <div>
      <h2>Usuarios</h2>

      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <button onClick={agregarUsuario}>
        Guardar
      </button>

      <hr />

      {usuarios.map((usuario) => (
        <div key={usuario.id_usuario}>
          {usuario.nombre}
        </div>
      ))}
    </div>
  )
}

export default Usuarios