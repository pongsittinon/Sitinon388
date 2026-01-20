// backend api demo
import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import fs from 'fs'
import path from 'path'

dotenv.config()
const app = express()
const PORT = process.env.PORT || 3000

app.use(cors())
app.use(express.json())

const logDir = path.join(process.cwd(), 'logs')
if (!fs.existsSync(logDir)) fs.mkdirSync(logDir)

app.use((req, res, next) => {
  const log = `${new Date().toISOString()} ${req.method} ${req.url}\n`
  fs.appendFileSync(path.join(logDir, 'access.log'), log)
  next()
})

app.get('/api/demo', (req, res) => {
  res.json({ message: 'API is working' })
})

app.use((err, req, res, next) => {
  res.status(500).json({ error: 'Internal Server Error' })
})

app.listen(PORT, () => console.log(`Server running on ${PORT}`))
