const mongoose=require('mongoose');

const connectToDB=async (req, res)=>{
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log('database connected successfully!');
        
        
    } catch (error) {
        console.log('database connection failed!', error);
        process.exit(1);
        
        
    }
}

module.exports=connectToDB;