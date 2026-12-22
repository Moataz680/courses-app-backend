const mongoose = require('mongoose');

const course_schema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    description: { type: String,required :true, trim: true },
    category: { type: String,required:true, trim: true },
},)

const courses_model = mongoose.model('Course',course_schema)

module.exports = courses_model