import { useEffect, useState } from "react"
import axios from "axios"
import "../App.css"

const API_LISTA = "http://localhost:3001/formularios"
const API_FORMULARIO = "http://localhost:3001/formulario"

type Pregunta = {
  id: number
  pregunta: string
  orden: number
  configuracion_respuesta: {
    tipo: "texto" | "opcion_multiple"
    opciones?: string[]
  }
}

type FormularioData = {
  id: number
  titulo: string
  preguntas: Pregunta[]
}

export default function Formulario() {
  const [formularios, setFormularios] = useState<string[]>([])
  const [seleccionado, setSeleccionado] = useState("")
  const [formulario, setFormulario] = useState<FormularioData | null>(null)

  // Cargar lista
  useEffect(() => {
    axios.get(API_LISTA)
      .then(res => setFormularios(res.data.formularios))
      .catch(err => console.error(err))
  }, [])

  // Cargar formulario seleccionado
  useEffect(() => {
    if (!seleccionado) return

    axios.post(API_FORMULARIO, { nombre: seleccionado })
      .then(res => setFormulario(res.data))
      .catch(err => console.error(err))
  }, [seleccionado])

  return (
    <div className="formulario">
      <h1>Formularios</h1>

      <select onChange={e => setSeleccionado(e.target.value)}>
        <option value="">Selecciona un formulario</option>
        {formularios.map(f => (
          <option key={f} value={f}>{f}</option>
        ))}
      </select>

      {formulario && (
        <>
          <h2>{formulario.titulo}</h2>

          {formulario.preguntas
            .sort((a, b) => a.orden - b.orden)
            .map(p => (
              <div key={p.id} className="pregunta">
                <label>{p.pregunta}</label>

                {p.configuracion_respuesta.tipo === "texto" && (
                  <input type="text" />
                )}

                {p.configuracion_respuesta.tipo === "opcion_multiple" &&
                  p.configuracion_respuesta.opciones?.map(op => (
                    <div className="opcion" key={op}>
                      <input
                        type="radio"
                        name={`pregunta-${p.id}`}
                        value={op}
                      />
                      <span>{op}</span>
                    </div>
                  ))
                }
              </div>
            ))}
        </>
      )}
    </div>
  )
}