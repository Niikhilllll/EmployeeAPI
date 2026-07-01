const jwt = require('jsonwebtoken');

const verifyJwt =(req,res,next)=>{
    const authHeader = req.headers.authorization || req.headers.Authorization;
    const accessToken = authHeader.split(' ')[1];
    jwt.verify(accessToken,process.env.ACCESS_TOKEN_SECRET,
        (err,decoded)=>{
            if(err) return res.status(404)
            req.user = decoded.userInfo.username;
            req.roles = decoded.userInfo.roles
            next();
        });
        
}

module.exports = verifyJwt;

