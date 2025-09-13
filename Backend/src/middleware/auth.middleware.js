const jwt = require('jsonwebtoken')
const authModel = require('../model/Authmodel')

const authMiddleware = async (req, res,next) => {
    const {token} = req.cookies
    console.log(token);
    
    if (!token) {
        return res.status(401).json({
            message: "1. Invalid token",
        })
    }
    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET)
        const user = authModel.findOne({
            _id:decoded.id
        })
        req.user = user;
        next();
    }catch(err){
        return res.status(401).json({
            message:"2. Invalid Token",
        })
    }
}

module.exports = authMiddleware;