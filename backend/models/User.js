import mongoose from 'mongoose';
export default mongoose.model('User',new mongoose.Schema({name:{type:String,required:true},email:{type:String,unique:true,lowercase:true,required:true},password:{type:String,required:true},role:{type:String,enum:['user','admin'],default:'user'}},{timestamps:true}));
