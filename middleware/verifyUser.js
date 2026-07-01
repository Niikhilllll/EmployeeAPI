const USER_ROLES  = require('../config/userRoles');

const verifyUser = (...allowedRoles)=>{
    return (req,res,next)=>{
    console.log(req.headers);
        if(!req?.roles) return res.status(404).json({"msg":"not allowed"});
        const rolesArray = [...allowedRoles];
        console.log(rolesArray);
        const result = req.roles.map(role=>rolesArray.includes(role)).find(val => val===true);
        if(!result) return res.status(403);
        next();
    }
}
   
module.exports = verifyUser;