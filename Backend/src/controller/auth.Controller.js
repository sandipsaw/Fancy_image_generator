const authModel = require('../model/Authmodel');
const bcrypt= require('bcryptjs');
const jwt = require('jsonwebtoken')

const registerController = async(req, res) =>{
    const { fullname : { firstname, lastname }, email, password } = req.body;

    const isUserAlreadyExist = await authModel.findOne({
        email
    })
    if(isUserAlreadyExist){// 409 Conflict → Best choice for “resource already exists”
        return res.status(409).json({
            message:"User Already exists with this Email",
            success:false,
        })
    }
    const hashPassword = await bcrypt.hash(password,10)

    const user = await authModel.create({
        fullname: {firstname, lastname },
        email,
        password:hashPassword,
    })

    const token = jwt.sign({id:user._id},process.env.JWT_SECRET);
    res.cookie("token",token)

    res.status(201).json({
        message: "User Registered successfully",
        user: {
            fullname: user.fullname,
            email: user.email,
            password: user.password,
            userId: user._id
        }
    })
}

const loginController = async(req,res)=>{
    const {email, password} = req.body

    const User = await authModel.findOne({
        email
    })
    if(!User){
        return res.status(401).json({
            message:"User not found , Invalid Email",
        })
    }
    const isPassword = await bcrypt.compare(password,User.password);
    if(!isPassword){
        return res.status(401).json({
            message:"Invalid Password"
        })
    }
    const token = jwt.sign({id:User._id},process.env.JWT_SECRET)
    res.cookie("token",token)

    res.status(201).json({
        message:"User logged in successfull",
        user:{
            email:User.email,
            _id:User._id,
            fullname:User.fullname
        }
    })
}

module.exports = {registerController,loginController}