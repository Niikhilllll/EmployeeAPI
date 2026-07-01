const User = require('../model/user');
const bcrypt = require('bcrypt');


const register= async(req,res)=>{
    if(!req.body.user || !req.body.pwd){
        return res.status(400).json({"Msg":'both username and password required'});
    } 

    const duplicate = await User.findOne({username:req.body.user}).exec();
    if(duplicate) return res.status(400).json({'msg':`username ${duplicate.username} already exists`});
    
    const name = req.body.user;
    const password = req.body.pwd;
    const hashPwd =await  bcrypt.hash(password,10);
    
    try{
        
        const result =await User.create({
            username:name,
            password:hashPwd
        });
        res.status(200).json(result);

    }
    catch(err){
        console.error(`REGISTER ERROR ${err}`);
    }
    
}

module.exports = register;