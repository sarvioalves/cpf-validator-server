const { Router } = require("express")
const { postCPF } = require("../controlador/CPFController")

const router = Router()

router.post('/', postCPF)

module.exports = router