const Courses_model = require('./courses_model')


const getAllCourses = async (req,res)=>{
    const courses = await Courses_model.find()
    res.json(courses)
}

const getCoursesById = async (req,res)=>{
    try{
        const course = await Courses_model.findById(req.params.id)
        if(!course){
        return res.status(404).json({message:'course not found'})
        }
        res.json(course)
    }catch(e){
        return res.status(404).json({message:'error:',e,message})
    }
}

const addCourse = async (req,res)=>{
    const newCourse = new Courses_model(req.body)
    await newCourse.save()
    res.status(201).json({
        message:"course added succesfuly",
        course: newCourse
    })
}

const deletCourse = async (req,res)=>{
    try{
        const id = req.params.id

        const course = await Courses_model.findByIdAndDelete(id)
        if (!course) {
            return res.status(404).json({
                message: "Course not found",
            });
        }
        return res.status(200).json({
            message: "Course deleted successfully",
        });
    }catch(e){
        return res.status(400).json({
            message: e.message,
        })
    }
}


const editCourse = async (req,res)=>{
    try{
        const id = req.params.id

        const course = await Courses_model.findByIdAndUpdate(id,{...req.body},{returnDocument: "after" ,runValidators: true })
        if (!course) {
            return res.status(404).json({
                message: "Course not found",
            });
        }
        return res.json({
                message: "course updated succesfuly",
                newCourse: course
            })
    }catch(e){
        return res.status(400).json({
            message: e.message,
        })
    }
}

module.exports={
    getAllCourses,
    addCourse,
    deletCourse,
    editCourse,
    getCoursesById
}