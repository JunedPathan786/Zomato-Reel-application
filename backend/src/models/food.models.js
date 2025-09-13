const mongoose = require('mongoose')

const foodPartnerSchema = new mongoose.Schema({
    name:{
        type:String,
        require:true
    },
    video:{
        type:String,
        require:true
    },
    description:{
        type:String,
    },
    foodPartner:{
        type:String,
        ref:"Foodpartner"
    },
    likeCount:{
        type:Number,
        default: 0
    },
    savesCount:{
        type:Number,
        default: 0
    },
})

const foodModel = mongoose.model("food", foodPartnerSchema)

module.exports = foodModel