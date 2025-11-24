import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import joyasRoutes from './routes/joyasRoutes.js'

const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

app.use((req, res, next) => {
  console.log(`👀 Petición recibida en: ${req.method} ${req.url}`)
  next()
})

app.get('/prueba', (req, res) => {
  res.send('¡El servidor está vivo y funcionando!')
})

app.use('/joyas', joyasRoutes)

app.listen(PORT, () => {
  console.log(`💎 Servidor encendido en http://localhost:${PORT}`)
})