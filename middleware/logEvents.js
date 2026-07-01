const path = require('path');
const fsPromises = require('fs').promises
const fs = require('fs');
const {format} = require('date-fns');
const {v4:uuid}= require('uuid');

const LogEvents = async (msg,filename)=>{
    const dateTime = format(new Date(),'yyyyMMdd\tHH:mm:ss');
    const logItem = `${dateTime}\t${msg}\n`;

    try{
        if(!fs.existsSync(path.join(__dirname,'..','logs'))){
            await fsPromises.mkdir(path.join(__dirname,'..','logs'));
        }
        await fsPromises.appendFile(path.join(__dirname,'..','logs',`${filename}`),logItem);
    }
    catch(err){
        console.error(`FROM LOGEVENTS:${err}`);
    }

}

module.exports = LogEvents;