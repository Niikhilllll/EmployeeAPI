const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const ROLES_LIST = require('../config/userRoles');
const verifyUser = require('../middleware/verifyUser');


router.get('/',userController.getAllUser);
router.post('/',verifyUser(ROLES_LIST.admin),userController.deleteUser);
router.get('/:id',userController.getUser);

module.exports = router;