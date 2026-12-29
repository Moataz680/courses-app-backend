const AppError = require("../utils/App_Error")
const HTTP_STATUS_TEXT = require("../utils/http_status_text")

const checkRole = (roles)=>{
    return (req,res,next)=>{
        const userRole = req.user.role
        if(roles.includes(userRole)){
            return next()
        }
        next(new AppError("you can't access this route",401,HTTP_STATUS_TEXT.FAIL))
    }
}


module.exports = checkRole