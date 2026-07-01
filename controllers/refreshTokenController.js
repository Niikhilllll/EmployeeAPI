const jwt = require('jsonwebtoken');

const handleRefresh = (req,res)=>{
    const cookie = req.cookies
    if(!cookie?.jwt) return res.status(401).json({'msg':'need to login again!'});
    const refreshToken = cookie?.jwt;
    jwt.verify(refreshToken,process.env.REFRESH_TOKEN_SECRET,
        (err,decoded)=>{
            if(err) return res.status(404).json({'msg':"unauthorized"});
              const accessToken=    jwt.sign({userInfo:{
        username:decoded.userInfo.username,
        roles:decoded.userInfo.roles
           }},
        process.env.ACCESS_TOKEN_SECRET,
        {expiresIn:'3m'});
        res.json(accessToken);
        }
    );
}

module.exports = handleRefresh;