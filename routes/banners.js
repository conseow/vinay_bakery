const express=require('express');
const router=express.Router();
const pool=require('../db');
const {auth,adminOnly}=require('../middleware/auth');

router.get('/',async(req,res)=>{
 try{const [rows]=await pool.query('SELECT * FROM banners WHERE is_active=1');res.json(rows);}catch(e){console.error(e);res.status(500).json({message:'Server error'});}
});

router.post('/',auth,adminOnly,async(req,res)=>{
 const {title,image_url,link_url}=req.body;
 try{const [result]=await pool.query('INSERT INTO banners (title,image_url,link_url) VALUES (?,?,?)',[title,image_url,link_url]);
 res.json({id:result.insertId,title,image_url,link_url});}catch(e){console.error(e);res.status(500).json({message:'Server error'});}
});

module.exports=router;