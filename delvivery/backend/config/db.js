import mongoose from "mongoose";

export const connectDB = async () =>{
    await mongoose.connect('mongodb://localhost:27017/Foody').then(()=>{
       console.log('DB connected') ;
    })
}