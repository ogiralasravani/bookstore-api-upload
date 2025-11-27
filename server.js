require('dotenv').config();

const express=require('express');
const connectToDB=require('./database/db');
const bookRoutes=require('./routes/book-routes');
const authorRoutes=require('./routes/author-router');
const app=express();
const PORT=process.env.PORT || 3000;

//connect to our database
connectToDB();

//middileware - > express.json()
app.use(express.json());

//book routes here
app.use("/api/books", bookRoutes);

//auth routes here

app.use('/api/authors',authorRoutes);


app.listen(PORT, ()=>{
    console.log(`server is running on prort ${PORT} `);
})