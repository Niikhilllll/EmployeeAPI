const User = require('../model/user');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const authentication = async(req,res)=>{
    const{user,pwd}= req.body;
    if(!user ||!pwd) return res.status(400).json({"msg":"both username and password required"});
    const foundUser = await User.findOne({username:user}).exec();
    if (!foundUser) {
    return res.status(401).json({ msg: "User not found" });
}
    const match =await  bcrypt.compare(pwd,foundUser.password);
    if(!match) return res.status(404).json({"msg":"password incorrect"});
    const roles =  Object.values(foundUser.roles);
    const accessToken = jwt.sign({userInfo:{
        username:foundUser.username,
        roles:roles
    }},
    process.env.ACCESS_TOKEN_SECRET,
    {expiresIn:'3m'}
);
    const refreshToken = jwt.sign({
        userInfo:{
            username:foundUser.username,
            roles:roles
        }
    },
    process.env.REFRESH_TOKEN_SECRET,
    {expiresIn:'1d'}
);
   foundUser.refreshToken = refreshToken;
   await foundUser.save();

   res.cookie('jwt',refreshToken,{
    httpOnly:true,
    sameSite:'None',
    maxAge:24*60*60*1000
   });
   res.status(200).json({accessToken});

    


}

module.exports = authentication;