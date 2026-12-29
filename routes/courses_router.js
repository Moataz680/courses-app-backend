const express = require('express')
const router = express.Router()
const coursesController = require('../controllers/courses_controller')
const coursesMiddleware = require('../middleWare/courses_middleware')
const isUserLogedIn = require('../middleWare/is_user_logged_in')


router.get(
    '/',
    isUserLogedIn,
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
