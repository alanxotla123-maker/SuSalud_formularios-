
import express from "express"
import cors from "cors"
import axios from "axios"

const app = express()
app.use(cors())
app.use(express.json())

const API_LISTA = "https://similarly-vehicle-rated-brass.trycloudflare.com/api/formularios"
const API_FORM = "https://similarly-vehicle-rated-brass.trycloudflare.com/api/formulario"
const TOKEN = "6|SEwWLhbOPDf8AvuEUvMyXcSrwZOGYk3byeR2kFogae8d81b5"

app.get("/formularios", async (_req, res) => {
  try {
    const response = await axios.get(API_LISTA, {
      headers: { Authorization: `Bearer ${TOKEN}` }
    })
    res.json(response.data)
  } catch (error) {
    res.status(500).json({ error: "Error obteniendo formularios" })
  }
})

app.post("/formulario", async (req, res) => {
  try {
    const { nombre } = req.body

    const response = await axios.get(
      `${API_FORM}/${encodeURIComponent(nombre)}`,
      {
        headers: { Authorization: `Bearer ${TOKEN}` }
      }
    )

    res.json(response.data)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: "Error obteniendo formulario" })
  }
})


app.listen(3001, () => {
  
  console.log("Backend corriendo en http://localhost:3001");
});