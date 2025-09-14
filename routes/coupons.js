const express=require('express');
const router=express.Router();
const pool=require('../db');
const {auth,adminOnly}=require('../middleware/auth');

router.post('/',auth,adminOnly,async(req,res)=>{
 const {code,discount_percent}=req.body;
 try{const [result]=await pool.query('INSERT INTO coupons (code,discount_percent) VALUES (?,?)',[code,discount_percent]);
 res.json({id:result.insertId,code,discount_percent});}catch(e){console.error(e);res.status(500).json({message:'Server error'});}
});

module.exports=router;