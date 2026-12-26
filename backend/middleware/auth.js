import jwt from 'jsonwebtoken';
export function protect(req,res,next){const t=(req.headers.authorization||'').replace(/^Bearer /,'');if(!t)return res.status(401).json({message:'Login required'});try{req.user=jwt.verify(t,process.env.JWT_SECRET);next()}catch{return res.status(401).json({message:'Session expired; sign in again'})}}
