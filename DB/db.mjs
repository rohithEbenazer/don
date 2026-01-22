import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();
export const DB=async()=>{
    try{
        await mongoose.connect(process.env.MANGOURL);
        console.log("db connected sucessfully");

    }
    catch(error){
        console.log("error in db connection",error.message);

    }
}