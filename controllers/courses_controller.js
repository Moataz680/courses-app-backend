const AppError = require('../utils/App_Error')
const Courses_model = require('../modules/courses_model')
const HTTP_STATUS_TEXT = require('../utils/http_status_text')

const getAllCourses = async (req,res,next)=>{
    try{
    //paigination----------------اخد جزء جزء زي الشانكس كدا شوية------
    // const page = req.query.page || 1
    // const limit = req.query.limit || 10
    // const skip = (page-1)*limit
    // const courses = await Courses_model.find().limit(limit).skip(skip)
    //-------------------------------------------------------------------
    const courses = await Courses_model.find()
    return res.json({status:HTTP_STATUS_TEXT.SUCCESS,data:{courses}})
    }catch(e){
        return next(new AppError(e.message,500,HTTP_STATUS_TEXT.ERROR))
    }
}

const getCourseById = async (req,res,next)=>{
    try{
        const course = await Courses_model.findById(req.params.id)
        if(!course){
            return next(new AppError('course not found',404,HTTP_STATUS_TEXT.FAIL))
        }
        res.json({status:HTTP_STATUS_TEXT.SUCCESS,data:{course}})
    }catch(e){
        return next(new AppError(e.message,500,HTTP_STATUS_TEXT.ERROR))
    }
}

const addCourse = async (req,res,next)=>{
    try{
    const newCourse = new Courses_model(req.body)
    await newCourse.save()
    res.status(201).json(
        {
            status:HTTP_STATUS_TEXT.SUCCESS,
            data:{newCourse}
        }
    )
    }catch(e){
        return next(new AppError(e.message,500,HTTP_STATUS_TEXT.ERROR))
    }
}

const deleteCourse = async (req,res,next)=>{
    try{
        const id = req.params.id

        const course = await Courses_model.findByIdAndDelete(id)
        if (!course) {
            return next(new AppError('course not found',404,HTTP_STATUS_TEXT.FAIL))
        }
        return res.status(200).json({status:HTTP_STATUS_TEXT.SUCCESS,data:{course}});
    }catch(e){
        return next(new AppError(e.message,500,HTTP_STATUS_TEXT.ERROR))
    }
}


const editCourse = async (req,res,next)=>{
    try{
        const id = req.params.id
        const updatedcourse = await Courses_model.findByIdAndUpdate(id,{...req.body},{returnDocument: "after" ,runValidators: true })
        if (!updatedcourse) {
            return next(new AppError('course not found',404,HTTP_STATUS_TEXT.FAIL))

        }
        return res.json({status:HTTP_STATUS_TEXT.SUCCESS,data:{updatedcourse}})
    }catch(e){
        return next(new AppError(e.message,500,HTTP_STATUS_TEXT.ERROR))
    }
}

module.exports={
    getAllCourses,
    addCourse,
    deleteCourse,
    editCourse,
    getCourseById
}
