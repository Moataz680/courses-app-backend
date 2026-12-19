const express = require('express')
const app = express()
const port = 3000
const coursesRouter = require('./courses/courses_router')
app.use(express.json())


app.use('/api/courses' , coursesRouter)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})