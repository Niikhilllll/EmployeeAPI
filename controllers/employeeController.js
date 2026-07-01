const Employee = require('../model/employee');
const { findOne } = require('../model/user');

const getAllEmployees = async(req,res)=>{
    const allEmployees =await  Employee.find().exec();
    res.status(200).json(allEmployees);
}
const createEmployee = async(req,res)=>{
    const {firstname ,lastname} = req.body
    if(!firstname ||!lastname) return res.status(400).json({'Msg':'both firstname and lastname required'});
    const employee = await Employee.create({
        firstname:firstname,
        lastname :lastname
    });
    res.json(employee);
}
const editEmployee = async(req,res)=>{
    if(!req.body._id) return res.status(400).json({'msg':"id is mandatory"});
    const id = req.body._id;
    const foundUser = await Employee.findOne({_id:id}).exec();
    if(!foundUser) return res.status(400).json({'msg':`id:${id} is invalid`});
    
    if(req.body.firstname){
        foundUser.firstname = req.body.firstname
    }
    if(req.body.lastname){
        foundUser.lastname = req.body.lastname
    }    await foundUser.save();

    res.status(200).json(foundUser);    
}
   
   
const deleteEmployee = async(req,res)=>{
    if(!req.body._id) return res.status(400).json({'msg':"id is mandatory"});
    const id = req.body._id;
    const foundUser = await Employee.findOne({_id:id}).exec();
    if(!foundUser) return res.status(400).json({'msg':`id:${id} is invalid`})
    await Employee.deleteOne({_id:id});
    res.status(200).json(foundUser);        
}

const getEmployeeById = async(req,res)=>{
        const id = req.params.id;
        const foundUser = await Employee.findOne({_id:id}).exec();
        if(!foundUser) return res.status(400).json({'msg':`id:${id} is invalid`})
        res.json(foundUser);
}

module.exports = {
    getAllEmployees,
    createEmployee,
    deleteEmployee,
    editEmployee,
    getEmployeeById

}




