const User = require('../model/user');
const jwt = require('jsonwebtoken');
const handleLogout = async (req,res)=>{
    const cookie = req.cookies
    if(!cookie?.jwt) return res.status(404).json({"msg":"unauthorized"});
    const refreshToken = cookie.jwt;
    const foundUser = await User.findOne({refreshToken:refreshToken}).exec();
    if(!foundUser) return res.status(400).json({"msg":"security threat"});
    foundUser.refreshToken = '';
    res.clearCookie('jwt',{
        httpOnly:true,
        sameSite:'None'
    });
    const result =await  foundUser.save();
    res.status(200).json({"msg":"Logout Successful"});
    
}

module.exports = handleLogout