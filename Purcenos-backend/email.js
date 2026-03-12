const nodemailer = require("nodemailer")

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
})

async function enviarEmail(dados) {
    await transporter.sendMail({
        from: "purceno.terraplanagem@gmail.com",
        to: "purceno.terraplanagem@gmail.com",
        subject: "Novo contato do site",
        text: `
Nome: ${dados.nome}
Email: ${dados.email}
Telefone: ${dados.telefone}

Mensagem:
${dados.mensagem}
        `
    })
}

module.exports = enviarEmail