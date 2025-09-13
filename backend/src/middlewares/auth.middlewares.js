const foodpartnerModel = require('../models/foodpartner.models')
const userModel = require('../models/user.models')
const jwt = require('jsonwebtoken')

async function authFoodPartnerMiddleware(req, res, next){
    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({
            message:"Please login first"
        })
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const foodPartner = await foodpartnerModel.findById(decoded.id);

        if (!foodPartner) {
            return res.status(401).json({
                message: "Invalid token or food partner not found"
            });
        }

        req.foodPartner = foodPartner;
        next();
        
    }catch(err){
        return res.status(401).json({
            message:"Invalid token"
        })
    }
}

async function authUserMiddleware(req, res, next) {
    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({
            message:"Please login first"
        })
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await userModel.findById(decoded.id);

        if (!user) {
            return res.status(401).json({
                message: "Invalid token or user not found"
            });
        }

        req.user = user;
        next();

    }catch(err){
        return res.status(401).json({
            message:"Invalid token"
        })
    }

}

module.exports ={
    authFoodPartnerMiddleware,
    authUserMiddleware
}