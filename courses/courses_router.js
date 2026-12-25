const express = require('express')
const router = express.Router()
const coursesController = require('./courses_controller')
const coursesMiddleware = require('./courses_middleware')

router.get(
    '/',
    coursesController.getAllCourses
)

router.get(
    '/:id',
    coursesMiddleware.checkCourseId,
    coursesMiddleware.validateCourseId,
    coursesController.getCourseById
)

router.post(
    '/',
    coursesMiddleware.addCourseDataRules,
    coursesMiddleware.validateDataOfNewCourse,
    coursesController.addCourse
)

router.delete(
    '/:id',
    coursesMiddleware.checkCourseId,
    coursesMiddleware.validateCourseId,
    coursesController.deleteCourse
)

router.patch(
    '/:id',
    coursesMiddleware.checkCourseId,
    coursesMiddleware.validateCourseId,
    coursesMiddleware.editCourseDataRules,
    coursesMiddleware.validateDataOfEditedCourse,
    coursesController.editCourse
)

module.exports = router