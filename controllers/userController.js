const User = require('../model/user');

const getAllUser = async (req,res)=>{
    const result  = await User.find().exec();
    res.status(200).json(result);
}

const deleteUser =async(req,res)=>{
    if(!req.body) return res.sendStatus(400);
    const id = req.body.id;
    if(!id) return res.sendStatus(400);
    const foundUser = await User.findOne({_id:id}).exec();
    if(!foundUser) return res.status(400).json({"msg":"no user with this id"});
    const result = await User.deleteOne({_id:foundUser.id});
    res.status(200).json(result);
    

} 

const getUser = async(req,res)=>{
      if(!req.params.id) return res.sendStatus(400);
    const id = req.params.id;
    const foundUser = await User.findOne({_id:id}).exec();
    if(!foundUser) return res.status(400).json({"msg":"no user with this id"});
    res.status(200).json(foundUser);

}

module.exports = {
    getAllUser,
    getUser,
    deleteUser
}
