const express = require('express');
const router = express.Router();
const productController=require('../controllers/productsController.js');
const validationSchema = require('../middleware/productValidator.js');
router.post('/api/products/createproduct',validationSchema,productController.postProduct)
module.exports=router
