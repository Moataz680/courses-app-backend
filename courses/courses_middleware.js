const {body , validationResult} = require('express-validator')

const addCourseDataRules = [
    body('name').notEmpty().withMessage('missing adding the name')
        .isString().withMessage('name must be a string'),

    body('price').notEmpty().withMessage('missing adding the price')
        .custom(value => typeof value === 'number' && value >= 0).withMessage('price must be a number'),

    body('description').notEmpty().withMessage('missing adding the description')
        .isString().withMessage('description must be a string'),


    body('category').notEmpty().withMessage('missing adding the category')
        .isString().withMessage('category must be a string'),
]

const validateDataOfNewCourse = (req,res,next)=>{
    const errors = validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json(errors.array())
    }
    next()
}

module.exports={
    validateDataOfNewCourse,
    addCourseDataRules,
}