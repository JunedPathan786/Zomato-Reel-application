const mongoose  = require('mongoose')

function connectDB() {
    mongoose.connect(process.env.MONGODB_URI)
    .then(()=>{
        console.log('Mongodb Connected Successfully');
    })
    .catch((error)=>{
        console.log("Mongodb Connection error", error);
    })
}

module.exports = connectDB;