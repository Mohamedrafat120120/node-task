const product=require('../models/ProductsModel')
exports.postProduct=(req,res)=>{

product.create(req.body).then((addedProduct)=>{
    res.status(200).json({message:'product added',data:addedProduct})
})


}