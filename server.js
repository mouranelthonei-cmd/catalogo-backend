const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();

app.use(express.json({ limit: "10mb" }));
app.use(cors());

const DB_FILE = "./db.json";

/* garante db */
if (!fs.existsSync(DB_FILE)) {
  fs.writeFileSync(DB_FILE, JSON.stringify({ produtos: [] }));
}

/* ler */
function readDB(){
  return JSON.parse(fs.readFileSync(DB_FILE));
}

/* salvar */
function saveDB(data){
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

/* teste */
app.get("/", (req,res)=>{
  res.send("API OK");
});

/* listar */
app.get("/produtos", (req,res)=>{
  const db = readDB();
  res.json(db.produtos);
});

/* adicionar */
app.post("/produtos", (req,res)=>{
  const db = readDB();

  const novo = {
    id: Date.now(),
    nome: req.body.nome,
    valor: req.body.valor,
    imagem: req.body.imagem
  };

  db.produtos.push(novo);
  saveDB(db);

  console.log("💾 SALVOU PRODUTO");

  res.json(novo);
});

/* iniciar */
const PORT = 3000;

app.listen(PORT, ()=>{
  console.log("🚀 servidor rodando na porta " + PORT);
}); 
