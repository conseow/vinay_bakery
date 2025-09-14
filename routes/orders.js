const express=require('express');
const router=express.Router();
const pool=require('../db');
const {auth}=require('../middleware/auth');

router.get('/',auth,async(req,res)=>{
 try{const [rows]=await pool.query('SELECT * FROM orders WHERE user_id=?',[req.user.id]);res.json(rows);}catch(e){console.error(e);res.status(500).json({message:'Server error'});}
});

module.exports=router;