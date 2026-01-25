const express = require("express")
const cors = require("cors")
const mysql = require("mysql2")

const app = express()
app.use(cors())
app.use(express.json())

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "db_blogpessoal"
})

db.connect((err) => {
  if (err) {
    console.log("Erro ao conectar:", err)
  } else {
    console.log("Banco conectado com sucesso!")
  }
})

app.post("/usuarios", (req, res) => {
  const { nome, usuario, senha, foto } = req.body

  const sql =
    "INSERT INTO tb_usuarios (nome, usuario, senha, foto) VALUES (?, ?, ?, ?)"

  db.query(sql, [nome, usuario, senha, foto], (err) => {
    if (err) return res.status(500).json(err)
    res.status(201).json({ mensagem: "Usuário cadastrado!" })
  })
})

app.get("/usuarios", (req, res) => {
//cria uma rota get - requisicao do cliente e resposta do servidor
const sql = "SELECT * FROM tb_usuarios"
//cria uma variavel chamada sql usando o comando que pega tds os registros da tabela tb_usuarios
db.query(sql, (err, result) => {
// executa o comando sql no banco (err se der erro e result dados q vieram do banco)
if (err) return res.status(500).json(err)
//envia status (500) erro interno e retorna o erro em json e para a funcao
res.status(200).json(result)
//se der ceerto status (200) envia os dados do banco para quem chamou a rota
})
})



app.listen(3333, () => {
  console.log("Servidor rodando na porta 3333")
})
