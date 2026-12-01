const express = require('express')

const server = express()

// Query params => ?nome=nodejs
// Route params => /curso/2
// Request body => { "nome": "nodejs", "tipo": "backend" }

server.get('/curso/:id', (req, res) => {
  //const nome = req.query.nome
  const id = req.params.id

  return res.json({ curso: `Id do curso: ${id}` })
})

server.listen(3000)
