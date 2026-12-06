const jwt=require('jsonwebtoken');
const userModel=require('../models/user.models');

module.exports.userAuth=async (req,res,next)=>{
    try{
        const token=req.headers.authorization.split(' ')[1]; 
        if(!token){
            return res.status(401).json({message:'Unauthorized'});
        }
       const decoded=jwt.verify(token,process.env.JWT_SECRET);
       const user=await userModel.findById(decoded.id);
       if(!user){
           return res.status(404).json({message:'User not found'});
       }
       req.user=user;
       next();
    }
    catch(err){
        res.status(500).json({message:'Server error'});
    }
}
