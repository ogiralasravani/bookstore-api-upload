const express=require('express');
const {createAuthor}=require('../controllers/authorsController');

const router=express.Router();

//all routes that are related to books only

router.post('/add', createAuthor);

module.exports=router;