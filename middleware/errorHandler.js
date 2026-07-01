const logEvents = require('./logEvents');

const errorHandler = (err,req,res,next)=>{
    logEvents(`${req.method} ${req.url}`,'errLog.txt');
    next();
}
module.exports = errorHandler;