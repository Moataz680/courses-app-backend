const express = require('express')
const router = express.Router()
const coursesController = require('../controllers/courses_controller')
const coursesMiddleware = require('../middleWare/courses_middleware')
const isUserLogedIn = require('../middleWare/is_user_logged_in')
const checkRole = require('../middleWare/check_role')
const USER_ROLES = require('../utils/user_roles')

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
    isUserLogedIn,
    checkRole([USER_ROLES.ADMIN]),
    coursesMiddleware.addCourseDataRules,
    coursesMiddleware.validateDataOfNewCourse,
    coursesController.addCourse
)

router.delete(
    '/:id',
    isUserLogedIn,
    checkRole([USER_ROLES.ADMIN]),
    coursesMiddleware.checkCourseId,
    coursesMiddleware.validateCourseId,
    coursesController.deleteCourse
)

router.patch(
    '/:id',
    isUserLogedIn,
    checkRole([USER_ROLES.ADMIN]),
    coursesMiddleware.checkCourseId,
    coursesMiddleware.validateCourseId,
    coursesMiddleware.editCourseDataRules,
    coursesMiddleware.validateDataOfEditedCourse,
    coursesController.editCourse
)

module.exports = router
