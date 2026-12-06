const mongoose=require('mongoose');
const blocllisttokenSchema=new mongoose.Schema({
    token:{
        type:String,
        required:true
    },
    createdAt:{
        type:Date,
        default:Date.now,
        expires:3600
    }
});

module.exports=mongoose.model('BlocklistToken', blocllisttokenSchema);
