const express = require('express')

const server = express()

// Query params => ?nome=nodejs
// Route params => /curso/2
// Request body => { "nome": "nodejs", "tipo": "backend" }

const cursos = ['Node JS', 'JavaScript', 'React Native']

server.get('/curso/:index', (req, res) => {
  //const nome = req.query.nome
  //const id = req.params.id
  const { index } = req.params

  return res.json({ curso: `Curso: ${cursos[index]}` })
})

server.listen(3000)
