const Courses_model = require('./courses_model')


const getAllCourses = async (req,res)=>{
    try{
    //paigination----------------اخد جزء جزء زي الشانكس كدا شوية------
    // const page = req.query.page || 1
    // const limit = req.query.limit || 10
    // const skip = (page-1)*limit
    // const courses = await Courses_model.find().limit(limit).skip(skip)
    //-------------------------------------------------------------------
    const courses = await Courses_model.find()
    return res.json({status:"success",data:{courses}})
    }catch(e){
        return res.status(400).json({status:"error",message:e.message})
    }
}

const getCoursesById = async (req,res)=>{
    try{
        const course = await Courses_model.findById(req.params.id)
        if(!course){
            return res.status(404).json({status:"fail",data:{course,msg:'course not found'}})
        }
        res.json({status:"success",data:{course}})
    }catch(e){
        return res.status(400).json({status:"error",message:e.message})
    }
}

const addCourse = async (req,res)=>{
    try{
    const newCourse = new Courses_model(req.body)
    await newCourse.save()
    res.status(201).json(
        {
            status:"success",
            data:{newCourse}
        }
    )
    }catch(e){
        return res.status(400).json({status:"error",message:e.message})
    }
}

const deletCourse = async (req,res)=>{
    try{
        const id = req.params.id

        const course = await Courses_model.findByIdAndDelete(id)
        if (!course) {
            return res.status(404).json({status:"fail",data:{course,msg:'course not found'}})
        }
        return res.status(200).json({status:"success",data:{course}});
    }catch(e){
        return res.status(400).json({status:"error",message:e.message})
    }
}


const editCourse = async (req,res)=>{
    try{
        const id = req.params.id

        const updatedcourse = await Courses_model.findByIdAndUpdate(id,{...req.body},{returnDocument: "after" ,runValidators: true })
        if (!updatedcourse) {
            return res.status(404).json({status:"fail",data:{updatedcourse,msg:'course not found'}})
        }
        return res.json({status:"success",data:{updatedcourse}})
    }catch(e){
        return res.status(400).json({status:"error",message:e.message})
    }
}

module.exports={
    getAllCourses,
    addCourse,
    deletCourse,
    editCourse,
    getCoursesById
}