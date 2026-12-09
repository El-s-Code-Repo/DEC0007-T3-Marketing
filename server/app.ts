import express from "express"
import * as fs from 'node:fs/promises';
import * as https from "node:https";
import cors from "cors"
import {User} from "./src/model/user.ts";
import {Connection} from "./src/model/connector.ts";
import jwt from "jsonwebtoken"
import {Raffle_ticket} from "./src/model/raffle_ticket.ts";

var segredo="kjsjdr3kjdskjsfkjjkq4tfklf";

let PUBLIC_KEY = "BCXiM9SgajQPXMZIqPe6LOonyLPSzi_22ko2eVvHokbztKemNb213Zq6WLMjUMeLiISQAOKuawHwJxcu2mkHAF4"

let PRIVATE_KEY = "GOVV2hSLu6izRUkj5QI3tjEjrtUbA0wU0krEVr7mFwY"


let app = express()

let PORT = 3000

app.use(cors());
app.use(express.json());
app.use(express.static('./server/static'));
app.use(express.static('./server/static/static'));

app.get("/api/health",function (req,res) {
    res.status(200).json(JSON.stringify("ok"))
})
// @ts-ignore
function autenticacao(req, res, next){

    var token = req.headers['x-access-token'];
    // console.log(token)
    if (!token) return res.status(401).json({ status: 'falha', mmsgessage: 'nao veio token' });

    jwt.verify(token, segredo, function(err:any, decoded:any) {
        if (err) return res.status(401).json({ status: 'falha', msg: 'token errado' });

        // se tudo estiver ok, salva no request para uso posterior

        req.email = decoded.email;

        next();
    });

}

app.post("/api/signup",async (req,res) => {
    // console.log(req.body)
    let temp = await User.create(req.body.name,req.body.email,0,req.body.password)

    // console.log(temp)
    // console.log(await User.get("test@example.com"))
    if(temp == null){
        res.status(201).json()
    }else{
        res.status(403).json({"reason":temp})
    }
    // res.status(500).json(JSON.stringify("FUCK"))
})

app.post("/api/login",async (req,res) => {
    let email:string = req.body.email
    let password:string = req.body.password

    if(await User.login(email,password)){

        let token = jwt.sign({ email }, segredo, {expiresIn: 1000 });
        res.status(200).json({token:token})

    }else{
        res.status(401).json({"reason":"E-mail ou senha inválidos."})
    }

})
app.get("/api/logincheck",autenticacao,function (req,res) {
    res.status(200).json(JSON.stringify("ok"))
})

app.get("/api/get/tickets",autenticacao,async (req,res) => {
    //@ts-ignore
    let claimedTickets = await Raffle_ticket.getTickets(req.email)

    // console.log(claimedTickets)
    res.status(200).json(JSON.stringify(claimedTickets))
})

app.post("/api/claim",autenticacao,async (req,res)=>{
    let code:string = req.body.code
    //@ts-ignore
    let claimerEmail = req.email
    // console.log(code)
    let error = Raffle_ticket.claim(code,claimerEmail)
    res.status(200).json(JSON.stringify(error))

})



app.get("/api/dev/newticket",async  (req,res) => {
    res.status(200).json(JSON.stringify(await Raffle_ticket.create()))
})

app.post("/api/subscribe",autenticacao,async (req,res)=>{
    console.log("people signup")
    //@ts-ignore
    let Email = req.email
    let potentialUser = await User.get(Email)
    if(potentialUser!== null){
        potentialUser.notification_link = JSON.stringify(req.body)

        await potentialUser.save()

    }

    res.status(200).json()

})


// app.listen(3000, function (){
//     console.log("waiting for people...")
//
// })



async function startServer() {
    await Connection.open();
    try {
        await Connection.db.command({ping:1}).then(value => {if(value.ok === 1){
            console.log(`Connected to MongoDB (${Connection.db.databaseName})`);
        }}) //test connection

        app.listen(PORT, function () {
            console.log("waiting for people... @ " + PORT);
        });


    } catch (err) {
        console.error("Failed to connect to MongoDB:", err);
        process.exit(1);
    }
}




await startServer(); //Needs to await otherwise the connection is closed

