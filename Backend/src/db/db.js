const mongoose = require('mongoose')

function connectToDb(){
    mongoose.connect(process.env.MONGODB_URI)
    .then(()=>{
        console.log("Database is connected");
    }).catch((err)=>{
        console.log(err);    
    })
}

module.exports = connectToDb;