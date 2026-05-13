const mongoose=require('mongoose')
const { type } = require('node:os')

const productsSchema=mongoose.Schema({
    title:{
        type:String,
        required:true,max_length:20
    },
    description:{type:String,require:true,max_length:200},
    price:{type:Number,required:true}
})

const productsmodel=mongoose.model('product',productsSchema)
module.exports=productsmodel