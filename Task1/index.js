const express=require('express')
const mongoose=require('mongoose')
const router = require('./routes/productsRoute')
const app=express()
app.use(express.json())
app.use(router)
mongoose.connect('mongodb://localhost:27017/Node-task-sesssion14').then(()=>{
    console.log('db connected succefully')
})
app.listen(5555,()=>{
    console.log('server running on port -> 5555')
})