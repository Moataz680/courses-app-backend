const { body, param, validationResult ,checkExact} = require('express-validator');
const AppError = require('../utils/App_Error');
const HTTP_STATUS_TEXT = require('../utils/http_status_text');
const USER_ROLES = require('../utils/user_roles');
const users_model = require('../modules/users_model');

const registerUserRules = [
    body('firstName')
        .trim()
        .notEmpty().withMessage('firstName is required')
        .isString().withMessage('firstName must be a string'),

    body('lastName')
        .trim()
        .notEmpty().withMessage('lastName is required')
        .isString().withMessage('lastName must be a string'),

    body('email')
        .notEmpty().withMessage('email is required')
        .isEmail().withMessage('please enter a valid email address')
        .normalizeEmail()
        .custom(async (email) => {
            const user = await users_model.findOne({ email });
            if (user) {
                return Promise.reject();
            }
            return true;
        }).withMessage('invalid email'),

    body('password')
        .notEmpty().withMessage('password is required')
        .isString().withMessage('password must be a string')
        .not().matches(/\s/).withMessage('password must not contain spaces')
        .isStrongPassword().withMessage('password must be at least 8 characters and include uppercase, lowercase, number, and symbol').hide(),

    body('phone')
        .optional()
        .isString().withMessage('enter the phone number in string type')
        .isMobilePhone('ar-EG').withMessage('please enter a valid Egyptian phone number'),

    checkExact(undefined,{message:'unknown input, you can only enter first name, second name, email, passord and phone number'})
    ];

const validateDataOfNewUSer = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return next(new AppError(errors, 400, HTTP_STATUS_TEXT.FAIL));
    }
    next();
};

module.exports = {
    registerUserRules,
    validateDataOfNewUSer,
};
