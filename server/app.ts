import express from "express"

import cors from "cors"

let app = express()


app.use(cors());
app.use(express.json());

app.get("/api/health",function (req,res) {
    res.status(200).json(JSON.stringify("ok"))
})

// app.post("/",function (req,res) {
//     // console.log(GameOfLife.prettyPrint(req.body))
//     let nextBoard = GameOfLife.calculateNextBoard(req.body)
//     // console.log(GameOfLife.prettyPrint(nextBoard))
//     res.status(201).json(JSON.stringify(nextBoard))
// })

app.listen(3000, function (){
    console.log("waiting for people...")

})