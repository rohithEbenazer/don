import mongoose from 'mongoose';
const USERSCHEMA=new mongoose.Schema({
    name:{
        typ:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    }
});
export const USER =mongoose.model('USER',USERSCHEMA);