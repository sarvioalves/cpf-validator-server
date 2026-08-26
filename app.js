const express = require('express')
const CPFRouter = require('./rotas/CPFRouter')

const cors = require("cors")

const app = express()
app.use(express.json())
//libera o acesso total à sua API para qualquer site ou domínio da internet.
app.use(cors({ origin: "*" }))

app.use('/cpf', CPFRouter)

const porta = 8000

app.listen(porta, () => {
    console.log(`Servidor ligado`)
})
