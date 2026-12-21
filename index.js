const express = require('express')
require('dotenv').config();
const app = express()
const mongoose = require('mongoose');
const courses_model = require('./courses/courses_model')
const port = 3000
const coursesRouter = require('./courses/courses_router')
app.use(express.json())


mongoose.connect(process.env.MONGO_URL).then(()=>{
  console.log('mongoDB connected')
})

app.use('/api/courses' , coursesRouter)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})