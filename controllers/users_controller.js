const AppError = require('../utils/App_Error');
const HTTP_STATUS_TEXT = require('../utils/http_status_text');
const UsersModel = require('../modules/users_model');


const createUser = async (req, res, next) => {
    try {
        const user = new UsersModel(req.body);
        await user.save();
        const safeUser = user.toObject();
        delete safeUser.password;
        return res.status(201).json({ status: HTTP_STATUS_TEXT.SUCCESS, data: { user: safeUser } });
    } catch (e) {
        return next(new AppError(e.message,500,HTTP_STATUS_TEXT.ERROR));
    }
};

module.exports = { createUser,};
