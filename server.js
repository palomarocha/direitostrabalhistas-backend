const express = require('express')
const cors = require('cors')
const fs = require('fs')

const app = express()
const PORT = 3000

app.use(cors())
app.use(express.json())

const FILE = './relatos.json'

if (!fs.existsSync(FILE)) {
  fs.writeFileSync(FILE, '[]')
}

const lerRelatos = () => {
  const data = fs.readFileSync(FILE)
  return JSON.parse(data)
}

const salvarRelatos = (relatos) => {
  fs.writeFileSync(FILE, JSON.stringify(relatos, null, 2))
}

app.get('/relatos', (req, res) => {
  const relatos = lerRelatos()
  res.json(relatos)
})

app.post('/relatos', (req, res) => {
  const { nome, mensagem } = req.body

  if (!nome || !mensagem) {
    return res.status(400).json({ error: 'Preencha todos os campos' })
  }

  const relatos = lerRelatos()

  const novo = {
    id: Date.now(),
    nome,
    mensagem
  }

  relatos.unshift(novo)
  salvarRelatos(relatos)

  res.json(novo)
})

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`)
})