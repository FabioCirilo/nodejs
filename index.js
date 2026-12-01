const express = require('express')

const server = express()

server.use(express.json())

// Query params => ?nome=nodejs
// Route params => /curso/2
// Request body => { "nome": "nodejs", "tipo": "backend" }

/*const cursos = ['Node JS', 'JavaScript', 'React Native']

server.get('/curso/:index', (req, res) => {
  //const nome = req.query.nome
  //const id = req.params.id
  const { index } = req.params

  return res.json({ curso: `Curso: ${cursos[index]}` })
}) */

// CRUD - Create, Read, Update, Delete
const cursos = ['Node JS', 'JavaScript', 'React Native']

// Middleware Global
server.use((req, res, next) => {
  console.log(`URL CHAMADA ${req.url}`)
  return next()
})

function checkCurso(req, res, next) {
  if (!req.body.nome) {
    return res.status(400).json({ error: 'Nome do curso é obrigatório!' })
  }

  return next()
}

function checkIndexCurso(req, res, next) {
  const curso = cursos[req.params.index]
  if (!curso) {
    return res.status(404).json({ error: 'Curso não encontrado!' })
  }
  return next()
}

server.get('/cursos', (req, res) => {
  return res.json(cursos)
})

server.get('/cursos/:index', checkIndexCurso, (req, res) => {
  //const nome = req.query.nome
  //const id = req.params.id
  const { index } = req.params

  return res.json({ curso: `Curso: ${cursos[index]}` })
})

// Criando curso
server.post('/cursos', checkCurso, (req, res) => {
  const { nome } = req.body
  cursos.push(nome)
  return res.json(cursos)
})

// Editando curso
server.put('/cursos/:index', checkIndexCurso, checkCurso, (req, res) => {
  const { index } = req.params
  const { nome } = req.body
  cursos[index] = nome
  return res.json(cursos)
})

// Excluindo curso
server.delete('/cursos/:index', checkIndexCurso, (req, res) => {
  const { index } = req.params
  cursos.splice(index, 1)
  return res.json({ menubar: 'Curso excluído com sucesso!' })
})

server.listen(3000)
