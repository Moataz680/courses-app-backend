const { nanoid } = require('nanoid')
const Fs = require('fs')
const dataPath = './data.json'


const readData= ()=>{
    const courses = Fs.readFileSync(dataPath , 'utf8')
    return JSON.parse(courses)
}

const searchCourseById = (id)=>{
    const courses = readData()
    const course = courses.find(c=>c.id===id)
    const courseIndex = courses.findIndex(c=>c.id===id)
    return {course , courses , courseIndex}
}
const addToData = (courses)=>{
    Fs.writeFileSync(dataPath , JSON.stringify(courses,null , 2),'utf8')
    return
}

const getAllCourses = (req,res)=>{
    const courses = readData()
    res.json(courses)
}

const addCourse = (req,res)=>{
    const courseID = nanoid(6)
    let courses = readData()
    courses.push(
    {
        id: courseID,
        name: req.body.name,
        price: req.body.price,
        description:req.body.description,
        category:req.body.category
    },
    )
    addToData(courses)
    res.json({
        massege:"course added succesfuly",
        course: searchCourseById(courseID).course
    })
}

const deletCourse = (req,res)=>{
    const corseId = req.params.id
    const data = searchCourseById(corseId)
    let courses = data.courses
    courses = courses.filter((c)=>c.id !== corseId)
    addToData(courses)
    res.json({
        massege:"course deleted succesfuly",
    })
}


const editCourse = (req,res)=>{
    let data = searchCourseById(req.params.id)
    let course = data.course
    let courses = data.courses
    courseIndex = data.courseIndex
    if(!course){
        return res.status(404).json({massage:'course not found'})
    }
    course = {...course, ...req.body}
    courses[courseIndex] = course
    addToData(courses)
    res.json({massege:"course updated succesfuly",course:course})
}

const getCoursesById = (req,res)=>{ 
    const course = searchCourseById(req.params.id).course
    if(!course){
        return res.status(404).json({massage:'course not found'})
    }
    res.json(course)
}

module.exports={
    getAllCourses,
    addCourse,
    deletCourse,
    editCourse,
    getCoursesById
}