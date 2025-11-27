const Author = require('../models/author');
const createAuthor = async (req, res) => {
    try {
        const newAuthor = new Author(req.body);
        await newAuthor.save();
        if (newAuthor) {
            res.status(201).json({
                success: true,
                message: "Author added successfully",
                data: newAuthor
            });

        }

    } catch (e) {
        console.log(e);

        res.status(400).json({
            success: false,
            message: "something went wrong1 please try again."
        });
    }
};

module.exports = { createAuthor }