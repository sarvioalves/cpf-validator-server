const { validaCPF } = require("../servico/CPFService")


function postCPF(req, res) {
    try {
        const cpf = req.body.cpf

        if (validaCPF(cpf)) {
            res.status(200)
            res.send("Cpf valido!")
        } else {
            res.status(400)
            res.send("cpf invalido!")
        }
    } catch (error) {
        res.status(500)
        res.send(error.message)
    }
}

module.exports = {
    postCPF
}