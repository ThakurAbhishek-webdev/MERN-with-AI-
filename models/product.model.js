const mongoose = require('mongoose');

const signupSchema = new mongoose.Schema(
{
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        minlength: 6
    },
    username: {
        type: String,
        required: true,
        unique: true
    },
    gender: {
        type: String,
        required: true,
        enum: ['male', 'female']
    }
},
{
    timestamps: true
}
);

const Signup = mongoose.model('Signup', signupSchema);

module.exports = Signup;