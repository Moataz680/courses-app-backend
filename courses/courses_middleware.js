const {body , validationResult, checkExact} = require('express-validator')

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
        return res.status(400).json({status:"fail",data:errors})
    }
    next()
}


const editCourseDataRules = [
    body('name').optional()
        .isString().withMessage('name must be a string'),

    body('price').optional()
        .custom(value => typeof value === 'number' && value >= 0).withMessage('price must be a number'),

    body('description').optional()
        .isString().withMessage('description must be a string'),

    body('category').optional()
        .isString().withMessage('category must be a string'),

    checkExact(undefined,{message:'you can edit only name,price,description and category'})
]

const validateDataOfEditedCourse = (req,res,next)=>{
    if(!req.body || Object.keys(req.body).length === 0){
        return res.status(400).json({status:"fail",data:{message:'no updates needed'}})
    }
    const errors = validationResult(req)
    if(!errors.isEmpty()){
        return res.status(400).json({status:"fail",data:errors})
    }
    next()
}

module.exports={
    validateDataOfNewCourse,
    addCourseDataRules,
    validateDataOfEditedCourse,
    editCourseDataRules,
}