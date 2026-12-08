var express = require('express');
var jwt            = require('jsonwebtoken');
var segredo="kjsjdr3kjdskjsfkjjkq4tfklf";
var path = require('path');

var app     = express();
const {
    MongoClient
} = require('mongodb');

var disciplinas;
var users;



app.use(express.json());
app.use(express.urlencoded({ extended: true })); // support encoded bodies




function autenticacao(req, res, next){

    var token = req.headers['x-access-token'];
	 if (!token) return res.status(401).json({ status: 'falha', mmsgessage: 'nao veio token' });
    
    jwt.verify(token, segredo, function(err, decoded) {
      if (err) return res.status(401).json({ status: 'falha', msg: 'token errado' });
      
      // se tudo estiver ok, salva no request para uso posterior
      req.id = decoded.id;
      
      next();
    });

}
app.use(express.static(__dirname + '/public'));


app.post('/login',async function (req,resp){
    let MSG = {'status':'falha'};
    let credenciais = req.body;
    let dados;
    dados = await users.findOne({id:credenciais.id});
    if (dados)
    {
        if (credenciais.id == dados.id && credenciais.pass == dados.pass)
        {
            // retorna um token
            var token = jwt.sign({ id:credenciais.id }, segredo, {expiresIn: 1000 });
            
            console.log(token);
            MSG = {status:'sucesso',token:token};
            resp.write(MSG);
            console.log('redireciona para o dash');
            return (    resp.sendFile(__dirname + '/app/dashboard.html'));
        }
        // aqui nao bateu ou o ID ou a pass
    }
    // aqui nao existe usuario
   
    resp.sendFile(__dirname + '/app/login.html')

});




// Rota para a página inicial
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/app/login.html');
});
  
  // Rota para a página "sobre"
app.get('/sobre',autenticacao, (req, res) => {
    res.sendFile(__dirname + '/app/sobre.html');
});
  
  // Rota para a página "contato"
app.get('/contato',autenticacao, (req, res) => {
    res.sendFile(__dirname + '/app/contato.html');
});

app.get(/^(.+)$/, function(req, res) {
    res.sendFile(__dirname + '/app/login.html');

})


async function conecta()
{
    let db;
    var client = new MongoClient('mongodb://127.0.0.1:27017');
    await client.connect();
    db = await client.db("AULAS");
    disciplinas = await db.collection("disciplinas");
    users       = await db.collection('users');
    console.log('conectado ao banco de dados')

    app.listen(3000,function(){
        console.log("Servidor web rodando na porta ",this.address().port);
    });
  
}


conecta();
