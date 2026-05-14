import express from "express"
import * as db from "./data/db.js"

const app = express()
const PORT = 3080
app.use(express.json())

app.get('/posts', (req,res)=>{
    const post = db.getAllPosts()
    res.status(200).json(post)
})

app.get('/posts/:id', (req,res) => {
    const post = db.getAllPosts()
    if(!post){
        return res.status(404).json({error:"Poszt nem található"});
        }
    res.status(200).json(post)
    })

app.post('/posts' , (req,res) => {
    const {title, content} = req.body;
    if(!title ||! content){
        return res.status(400).json({error:"Poszt adat hiány"})
    }
    res.status(201).json(title,content)
})

app.listen(PORT, () =>{
    console.log("Server runs on ${PORT}")
})

