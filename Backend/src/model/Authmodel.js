const mongoose = require('mongoose');

const authSchema = new mongoose.Schema({
    fullname:{
        firstname:{
            type:String,
            require:true,
        },
        lastname:{
            type:String,
            require:true,
        },
    },
    email:{
        type:String,
        require:true,
        unique:true
    },
    password:{
        type:String
    }
},{timestamps:true})

const authModel = mongoose.model("user",authSchema)

module.exports = authModel;