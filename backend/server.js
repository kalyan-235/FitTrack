import express from 'express';import mongoose from 'mongoose';import cors from 'cors';import dotenv from 'dotenv';import morgan from 'morgan';
import auth from './routes/auth.js';import features from './routes/features.js';dotenv.config();
const app=express();app.use(cors({origin:process.env.CLIENT_URL||'http://localhost:5173'}));app.use(express.json());app.use(morgan('dev'));
app.get('/api/health',(q,s)=>s.json({status:'ok'}));app.use('/api/auth',auth);app.use('/api',features);
app.use((e,q,s,n)=>{console.error(e);s.status(e.status||500).json({message:e.message||'Server error'})});
mongoose.connect(process.env.MONGO_URI).then(()=>app.listen(process.env.PORT||5000,()=>console.log('API ready on port '+(process.env.PORT||5000)))).catch(e=>{console.error(e);process.exit(1)});
