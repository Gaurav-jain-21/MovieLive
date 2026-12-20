const mongoose= require('mongoose')

const connectDB= async()=>{
    try{
        const conn= await mongoose.connect(process.env.MONGO_URI)
        console.log('MongoDB is connected');
    }
    catch(error){
        console.log("message of the error: ",error)
    }
}

module.exports = connectDB;