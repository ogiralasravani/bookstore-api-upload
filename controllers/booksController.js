const Book = require('../models/book');
const Author = require('../models/author');

const addNewBook = async (req, res) => {
    try {

        const newBookFormData = req.body;
        // await newBookFormData.save();
        const newlyCreatedBook = await Book.create(newBookFormData);

        if (newBookFormData) {
            res.status(201).json({
                success: true,
                message: 'book added successfully',
                data: newlyCreatedBook
            })
        }

    } catch (e) {
        console.log(e);
        res.status(500).json({
            success: false,
            message: e.message
        })


    }


};

const getAllBooks = async (req, res) => {
    try {
        const allBooks = await Book.find({});

        if (allBooks.length > 0) {
            res.status(200).json({
                success: true,
                message: 'list of books fetched succesfully',
                data: allBooks

            })
        } else {
            res.status(404).json({
                success: false,
                message: 'no book found'
            })
        }

    } catch (e) {
        console.log(e);
        res.status(500).json({
            success: false,
            message: 'something went wrong! please try again'
        })


    }
};

const getBookByAuthor = async (req, res) => {
    try {
        const { authorName } = req.query;

        if (!authorName) {
            return res.status(400).json(
                {
                    message: 'Author name is required for searching.'
                });
        }


        const books = await Book.find({})
            .populate({
                path: 'author',
                match: { name: new RegExp(authorName, 'i') }
            })
            .exec();

        // Filter out books where the author was not found or did not match
        const filteredBooks = books.filter(book => book.author !== null);

        res.status(200).json(filteredBooks);
    } catch (error) {
        res.status(500).json(
            {
                success: false,
                message: error.message
            });
    }
};

const updateBookById = async (req, res) => {
    try {
        const updatedBookFormData = req.body;
        const getCurrentBookId = req.params.id;
        const updatedBook = await Book.findByIdAndUpdate(getCurrentBookId, updatedBookFormData, {
            new: true,
        });
        if (!updatedBook) {
            res.status(404).json({
                success: false,
                message: "something went wrong with this id"

            })
        }
        res.status(200).json({
            success: true,

            data: updatedBook
        })

    } catch (e) {
        console.log(e);

        res.status(500).json({
            success: false,
            message: 'something went wrong! please try again'
        })


    }

};

const deleteBookById = async (req, res) => {
    try {

        const getCurrentBookId = req.params.id;
        const deleteBook = await Book.findByIdAndDelete(getCurrentBookId);

        if (!deleteBook) {
            res.status(404).json({
                success: false,
                message: 'book not found with this id'
            })

        }
        res.status(200).json({
            success: true,
            data: deleteBook
        })

    } catch (e) {
        console.log(e);
        res.status(500).json({
            success: false,
            message: 'something went wrong! please try again'
        })



    }

};


module.exports = {
    addNewBook,
    getAllBooks,
    getBookByAuthor,
    updateBookById,
    deleteBookById

};