const Courses_model = require('./courses_model')


const getAllCourses = async (req,res)=>{
    const courses = await Courses_model.find()
        if(courses.length == 0){
        return res.status(404).json({message:'no courses found'})
        }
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
        return res.status(404).json({message:'error: wrong course id'})
    }
}

const addCourse = async (req,res)=>{
    const newCourse = new Courses_model(req.body)
    await newCourse.save()
    res.json({
        message:"course added succesfuly",
        course: await Courses_model.findById(newCourse._id)
    })
}

const deletCourse = async (req,res)=>{
    try{
        const id = req.params.id

        const course = await Courses_model.findById(id)
        if (!course) {
            return res.status(404).json({
                message: "Course not found",
            });
        }

        const deletedCourse = await Courses_model.findByIdAndDelete(id)
        if (!deletedCourse) {
            return res.status(500).json({
                message: "Failed to delete course",
            });
        }

        const stillExists = await Courses_model.exists({ _id: id });
        if (stillExists) {
            return res.status(500).json({
                message: "Course still exists after deletion attempt",
            });
        }
        return res.status(200).json({
            message: "Course deleted successfully",
        });
    }catch(e){
        return res.status(400).json({
            message: e,
        })
    }
}


const editCourse = async (req,res)=>{
    try{
        const id = req.params.id

        const course = await Courses_model.findById(id)
        if (!course) {
            return res.status(404).json({
                message: "Course not found",
            });
        }
        const updatedCourse = await Courses_model.findByIdAndUpdate(id,{...req.body},{returnDocument: "after" ,runValidators: true })
        return res.json({
                message: "course updated succesfuly",
                newCourse: updatedCourse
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