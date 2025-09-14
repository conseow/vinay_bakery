const express=require('express');
const router=express.Router();
const pool=require('../db');
const {auth,adminOnly}=require('../middleware/auth');

router.get('/', async (req,res)=>{
 try{const [rows]=await pool.query('SELECT * FROM products');res.json(rows);}catch(e){console.error(e);res.status(500).json({message:'Server error'});}
});

router.post('/',auth,adminOnly,async(req,res)=>{
 const {name,description,price,stock,image_url,category}=req.body;
 try{const [result]=await pool.query('INSERT INTO products (name,description,price,stock,image_url,category) VALUES (?,?,?,?,?,?)',[name,description,price,stock,image_url,category]);
 res.json({id:result.insertId,name,description,price,stock,image_url,category});}catch(e){console.error(e);res.status(500).json({message:'Server error'});}
});

module.exports=router;