import { useEffect, useState } from 'react'
import { supabase } from '../supabase'

function Editoriales() {
  const [editoriales, setEditoriales] = useState([])
  const [nombre, setNombre] = useState('')

  useEffect(() => {
    obtenerEditoriales()
  }, [])

  async function obtenerEditoriales() {
    const { data, error } = await supabase
      .from('editoriales')
      .select('*')

    if (error) {
      alert(error.message)
      return
    }

    setEditoriales(data || [])
  }

  async function agregarEditorial() {
    const { error } = await supabase
      .from('editoriales')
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
    obtenerEditoriales()
  }

  return (
    <div>
      <h2>Editoriales</h2>

      <input
        type="text"
        placeholder="Nombre de la editorial"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <button onClick={agregarEditorial}>
        Guardar
      </button>

      <hr />

      {editoriales.map((editorial) => (
        <div key={editorial.id_editorial}>
          {editorial.nombre}
        </div>
      ))}
    </div>
  )
}

export default Editoriales