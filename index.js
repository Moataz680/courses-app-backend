const express = require('express')
require('dotenv').config();
const cors = require('cors')
const app = express()
const mongoose = require('mongoose');
const courses_model = require('./courses/courses_model')
const port = 3000
const coursesRouter = require('./courses/courses_router')

//for browser cor errors
app.use(cors())

app.use(express.json())

mongoose.connect(process.env.MONGO_URL).then(()=>{
  console.log('mongoDB connected')
})

app.use('/api/courses' , coursesRouter)


//for all routes errors
app.use((req,res,next)=>{
  res.status(404).json({status:"error",message:'not found'})
})


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})