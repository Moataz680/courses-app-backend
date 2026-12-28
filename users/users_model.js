const mongoose = require('mongoose');
const validator = require('validator');
const USER_ROLES = require('../utils/user_roles');

const userSchema = new mongoose.Schema(
    {
        firstName: {
            type: String,
            required: [true, 'First name is required'],
            trim: true,
        },
        lastName: {
            type: String,
            required: [true, 'Last name is required'],
            trim: true,
        },
        email: {
            type: String,
            required: [true, 'Email is required'],
            unique: true,
            lowercase: true,
            trim: true,
            validate: {
                validator: validator.isEmail,
                message: 'Please enter a valid email address',
            },
        },
        password: {
            type: String,
            required: [true, 'Password is required'],
        },
        phone: {
            type: String,
            sparse: true,
            trim: true,
            validate: {
                validator: (value) => validator.isMobilePhone(value, 'ar-EG'),
                message: 'Please enter a valid Egyptian phone number',
            },
        },
        role: {
            type: String,
            enum: Object.values(USER_ROLES),
            default: USER_ROLES.USER,
        },
    },
    {
        timestamps: true,
    }
);

const users_model = mongoose.model('User', userSchema);

module.exports = users_model;
