const jwt=require('jsonwebtoken');
const userModel=require('../models/captain.models');

module.exports.captainAuth=async (req,res,next)=>{
    try{
        const token=req.headers.authorization.split(' ')[1]; 
        if(!token){
            return res.status(401).json({message:'Unauthorized'});
        }
       const decoded=jwt.verify(token,process.env.JWT_SECRET);
       const captain=await userModel.findById(decoded.id);
       if(!captain){
           return res.status(404).json({message:'Captain not found'});
       }
       req.captain=captain;
       next();
    }
    catch(err){
        res.status(500).json({message:'Server error'});
    }
}
