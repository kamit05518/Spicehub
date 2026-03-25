const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    resetOTP: String,
    resetOTPExpiry: Date,
});


module.exports = mongoose.model('User2', userSchema);
