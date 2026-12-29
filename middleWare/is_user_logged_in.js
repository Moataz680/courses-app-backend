const jwt = require('jsonwebtoken');
const AppError = require('../utils/App_Error');
const HTTP_STATUS_TEXT = require('../utils/http_status_text');
const UsersModel = require('../modules/users_model');
const mongoose = require('mongoose');

const unauth = (next)=> next(new AppError('Unauthorized',401,HTTP_STATUS_TEXT.FAIL));

const isUserLogedIn = async(req,res,next)=>{
    try{
        const token = req.cookies.token
        if(!token){
            return unauth(next)
        }
        let decodedToken;
        try{
            decodedToken = jwt.verify(token,process.env.JWT_SECRET)
        }catch(e){
            return unauth(next)
        }
        const userId = decodedToken?.id
        if(!mongoose.isValidObjectId(userId)){
            return unauth(next)
        }
        const user = await UsersModel.findById(userId).select('-password')
        if(!user){
            return unauth(next)
        }
        req.user = user
        return next()
    }catch(e){
        return next(new AppError(e.message,500,HTTP_STATUS_TEXT.ERROR));
    }
}

module.exports = isUserLogedIn