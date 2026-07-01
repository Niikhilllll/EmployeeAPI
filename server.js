require('dotenv').config();
const express = require('express');
const app = express();
const cors = require('cors');
const path = require('path');
const corsOptions = require('./config/corsOptions')
const fsPromises = require('fs').promises
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const connectDB = require('./config/connectDB');
const { default: mongoose } = require('mongoose');
const cookieParser = require('cookie-parser');
const verifyJwt = require('./middleware/verifyJwt');
const PORT = process.env.PORT || 3500;

connectDB();
app.use(cookieParser());
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.json());

// Temporary check:
app.use((req, res, next) => {
    console.log("Body directly after express.json():", req.body);
    next();
});
app.use(express.urlencoded({extended:false}));
app.use(express.static(path.join(__dirname,'./public')));


app.use('/',require('./routes/main'));
app.use('/register',require('./routes/api/register'));
app.use('/auth',require('./routes/auth'));
app.use('/refresh',require('./routes/refresh'));
app.use('/logout',require('./routes/logOut'));
app.use(verifyJwt);
app.use('/employees',require('./routes/api/employee'));
app.use('/users',require('./routes/user'));

app.all(/.*/,(req,res)=>{
    res.status(404);
    if(req.accepts('html')){
        res.sendFile(path.join(__dirname,'views','404.html'));
    }
    else if(req.accepts('json')){
        res.json({error:'404 not found'})
    }
    else{
        res.type('txt').send("404 not found");
    }
});


app.use(errorHandler);
mongoose.connection.once('open',()=>{
    console.log("connect to DB");
    app.listen(PORT,()=>console.log(`server running on port:${PORT}`));
})
