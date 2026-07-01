const express = require('express');
const router = express.Router();
const path = require('path');
const fsPromises = require('fs').promises;

router
  .get(/^\/$/,(req,res)=>res.sendFile(path.join(__dirname,'..','views','index.html')));

module.exports = router;