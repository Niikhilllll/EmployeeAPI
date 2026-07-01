const logEvents = require('./logEvents');


const logger = (req,res,next)=>{
    logEvents(`${req.method}\t${req.url}`,'req.txt');
    next(); 
}


module.exports = logger;