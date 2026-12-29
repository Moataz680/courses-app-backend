const AppError = require('../utils/App_Error');
const HTTP_STATUS_TEXT = require('../utils/http_status_text');
const UsersModel = require('../modules/users_model');
const bcrypt = require('bcrypt');
const generateToken = require('../utils/generate_JWT_token');
const setTokenCookie = require('../utils/set_token_cookie');



const createUser = async (req, res, next) => {
    try {
        const hashedPass  = await bcrypt.hash(req.body.password , 10)
        req.body.password = hashedPass
        const user = new UsersModel(req.body);
        await user.save();
        const token = generateToken({id:user._id})
        user.password = undefined
        setTokenCookie(res,token)
        return res.status(201).json({ status: HTTP_STATUS_TEXT.SUCCESS, data: { user } });
    } catch (e) {
        return next(new AppError(e.message,500,HTTP_STATUS_TEXT.ERROR));
    }
};

const logInUser = async(req,res,next)=>{
    try{
    const email = req.body.email
    const password = req.body.password

    if(!email || !password){
        return next(new AppError('invalid email or passwod',400 , HTTP_STATUS_TEXT.FAIL))
    }
    const user = await UsersModel.findOne({email})
    if(!user){
        return next(new AppError('invalid email or passwod',400 , HTTP_STATUS_TEXT.FAIL))
    }
    const check = await bcrypt.compare(password,user.password)
    if(check){
        const token = generateToken({id:user._id})
        setTokenCookie(res,token)
        return res.status(200).json({ status: HTTP_STATUS_TEXT.SUCCESS, data: { message:"user logged in successfuly"} });
    }else{
        next(new AppError('invalid email or passwod',400 , HTTP_STATUS_TEXT.FAIL))
    }
}catch(e){
    return next(new AppError(e.message,500,HTTP_STATUS_TEXT.ERROR));
}
}

const logOutUser = (req,res,next)=>{
    setTokenCookie(res,null)
    return res.status(200).json({ status: HTTP_STATUS_TEXT.SUCCESS, data: { message:"user logged out successfuly"}});
}

module.exports = {
    createUser,
    logInUser,
    logOutUser
};
