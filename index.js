const express = require('express')
require('dotenv').config();
const cors = require('cors')
const app = express()
const mongoose = require('mongoose');
const port = 3000
const coursesRouter = require('./routes/courses_router');
const usersRouter = require('./routes/users_router');
const AppError = require('./utils/App_Error');
const HTTP_STATUS_TEXT = require('./utils/http_status_text')
const global_error_handler = require('./utils/global_error_handler')
const cookieParser = require('cookie-parser');

//for browser cor errors
app.use(cors())

app.use(express.json())
//to parse the cookie
app.use(cookieParser())

mongoose.connect(process.env.MONGO_URL).then(()=>{
  console.log('mongoDB connected')
}).catch((e)=>{
  console.log(e.message)
})

app.use('/api/courses' , coursesRouter)
app.use('/api/users', usersRouter)


//middleware for all routes errors
app.use((req,res,next)=>{
  next(new AppError('route not found',404,HTTP_STATUS_TEXT.FAIL))

})

//global error handler
app.use((err,req,res,next)=>{global_error_handler(err,req,res,next)})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
