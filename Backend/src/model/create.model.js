const mongoose = require('mongoose');

const createSchema = new mongoose.Schema({
    image:String,
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"users"
    }
})

const createModel = mongoose.model("image",createSchema);

module.exports = createModel;