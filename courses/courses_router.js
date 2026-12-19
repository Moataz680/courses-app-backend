const express = require('express')
const router = express.Router()
const coursesController = require('./courses_controller')


router.get('/',coursesController.getAllCourses)
router.get('/:id',coursesController.getCoursesById)
router.post('/',coursesController.addCourse)
router.delete('/:id',coursesController.deletCourse)
router.patch('/:id',coursesController.editCourse)

module.exports = router