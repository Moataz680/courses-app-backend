const express = require('express');
const router = express.Router();
const usersController = require('../controllers/users_controller');
const usersMiddleware = require('../middleWare/users_middleware');
const isUserLogedIn = require('../middleWare/is_user_logged_in')

router.post(
    '/register',
    usersMiddleware.registerUserRules,
    usersMiddleware.validateDataOfNewUSer,
    usersController.createUser
);

router.post(
    '/login',
    usersController.logInUser
);

router.post(
    '/logout',
    isUserLogedIn,
    usersController.logOutUser
)

module.exports = router;
