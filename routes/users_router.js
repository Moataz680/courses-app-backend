const express = require('express');
const router = express.Router();
const usersController = require('../controllers/users_controller');
const usersMiddleware = require('../middleWare/users_middleware');

router.post(
    '/regester',
    usersMiddleware.registerUserRules,
    usersMiddleware.validateDataOfNewUSer,
    usersController.createUser
);


module.exports = router;
