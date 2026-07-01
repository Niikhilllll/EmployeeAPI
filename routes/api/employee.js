const express = require('express');
const router = express.Router();
const employeeController = require('../../controllers/employeeController');
const USER_ROLES = require('../../config/userRoles');
const verifyUser = require('../../middleware/verifyUser');

router.get('/',employeeController.getAllEmployees);
router.post('/',verifyUser(USER_ROLES.admin,USER_ROLES.editor),employeeController.createEmployee);
router.put('/',verifyUser(USER_ROLES.admin,USER_ROLES.editor),employeeController.editEmployee);
router.delete('/',verifyUser(USER_ROLES.admin),employeeController.deleteEmployee);
router.get('/:id',employeeController.getEmployeeById);


module.exports =router;