const express=require('express');
const {addNewBook, getAllBooks, getBookByAuthor, updateBookById, deleteBookById}=require('../controllers/booksController');


const router=express.Router();

//all routes that are related to books only

router.post('/add', addNewBook);
router.get('/get', getAllBooks);
router.get('/get/search-by-author', getBookByAuthor);
router.put('/update/:id', updateBookById);
router.delete('/delete/:id', deleteBookById)



module.exports=router;