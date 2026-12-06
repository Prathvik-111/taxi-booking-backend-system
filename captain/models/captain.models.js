const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true, 
        unique: true
    },
    password: {
        type: String,   
        required: true
    },
    isVerified: {
        type: Boolean,
        default: false  
}})

const Captain = mongoose.model('captain', userSchema);
module.exports = Captain;