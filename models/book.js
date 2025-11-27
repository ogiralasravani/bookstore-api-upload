const mongoose=require('mongoose');

const BookSchema=new mongoose.Schema({
    title:{
        type:String,
        required:[true, 'Book title is required'],
        trim: true,
        maxLength:[100, 'Book title can not be more than 100 characters']
    },
    author:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Author',
        required:[true, 'Book title is required'],
        trim: true,
      

    },
    year:{
        type:Number,
        required:[true, 'publication year is required'],
        min:[1000, 'year must be atleast 1000'],
        max:[new Date().getFullYear(), 'year can not be in the future']
    },
    createdAt:{
        type:Date,
        default: Date.now
    }

})

module.exports=mongoose.model("Book", BookSchema);