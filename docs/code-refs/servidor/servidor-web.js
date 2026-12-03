var express = require("express");
var cors = require("cors");
var app = express();
const path = require('path');
const webpush = require("web-push");
const ejs = require("ejs");

const chaves = require("./chaves.json");
const SUBJECT = "mailto:fabio.rocha@gmail.com";

async function envia(destinatario, assunto) {
  // Para enviar notificacoweb-push generate-vapid-keys --jsones, deve-se identificar-se usando sua chave publica e privada

  try {
  webpush.setVapidDetails(SUBJECT, chaves.publicKey, chaves.privateKey);

  console.log("DESTINO", destinatario);
  // envia mensagem para um cliente
  // para isso, precisa saver o pushSubscription que o cliente obteve ao se registrar

  webpush.sendNotification(
    destinatario,
    JSON.stringify({
      title: "Mensagem",
      message: assunto,
    })
  );
}
catch(e)
{
  
}
}

var lista = [];
app.use(express.static("PWA"));

const templatePath = path.join(
  __dirname,
  "../..",
  "views",
  "templatePlanoEnsinoVIEW.ejs",
);

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.json());
app.use(cors());

app.get("/lista", async function (req, resp) {
  console.log("Listagem de todos os clientes cadastrados");
  resp.send(lista);
});
app.get("/adm", async function (req, resp) {

   const html = await ejs.renderFile('./views/adm.ejs', {
    lista:lista,
    mostraTitulo:"Lista de usuarios"
    });


    resp.send(html);
 
});

app.get("/msg", async function (req, resp) {

  try {

    console.log("Envia mensagem para um cliente");

    let alvo = parseInt(req.query.alvo);
    let msg = req.query.msg;

    console.log("alvo=", alvo);
    console.log("msg=", msg);

    if (isNaN(alvo) || !lista[alvo]) {
      return resp.status(404).send("Cliente não encontrado");
    }

    let cliente = lista[alvo].key;

    // A subscription já é um objeto
    let key = typeof cliente === "string"
      ? JSON.parse(cliente)
      : cliente;

    await envia(key, msg);

    resp.json({
      sucesso: true,
      mensagem: "Notificação enviada"
    });

  } catch (erro) {

    console.error("Erro ao enviar Push:", erro);

    resp.status(500).json({
      sucesso: false,
      erro: erro.message
    });

  }

});

app.post("/cadastra", async function (req, resp) {
  console.log("Cadastra um cliente");
  console.log(req.body);
  let nome = req.body.nome;
  lista.push({nome:nome, key:req.body.key});

  resp.end();
});

app.get(/^(.+)$/, function (req, res) {
  try {
    res.write("A pagina que vc busca nao existe");
    res.end();
  } catch (e) {
    res.end();
  }
});

async function init() {
  app.listen(4500, function () {
    console.log("SERVIDOR WEB na porta 4500");
  });
}

init();
