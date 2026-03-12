require("dotenv").config()
const express = require("express")
const cors = require("cors")
const enviarEmail = require("./email")

const app = express()

app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {
    res.send("Servidor rodando 🚀")
})

app.post("/contato", async (req, res) => {
    try {
        console.log(req.body)

        await enviarEmail(req.body)

        res.status(200).json({ mensagem: "Email enviado com sucesso" })
    } catch (erro) {
        console.error("ERRO REAL:", erro)
        res.status(500).json({ erro: "Erro ao enviar email" })
    }
})

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`)
})