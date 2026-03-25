const bcrypt = require('bcrypt');
const sendEmail = require('../utill.js/sendemail');
const RegisterModel = require('../models/registeration');

exports.sendOTP = async (req, res) => {
    try {
        const email = req.body.email?.trim().toLowerCase();
        if (!email) return res.status(400).json({ message: 'Email is required.' });

        const user = await RegisterModel.findOne({ email });
        if (!user) {
            return res.status(200).json({ message: 'If a user with that email exists, an OTP has been sent.' });
        }

        const otp = Math.floor(100000 + Math.random() * 900000);
        user.resetOTP = otp;
        user.resetOTPExpiry = Date.now() + 15 * 60 * 1000;
        await user.save();

        try {
            await sendEmail(email, 'Your OTP Code', `Your OTP is ${otp}`);
        } catch (err) {
            user.resetOTP = user.resetOTPExpiry = undefined;
            await user.save();
            return res.status(500).json({ 
                message: 'Failed to send OTP email. Please try again later.', 
                error: process.env.NODE_ENV === 'development' ? err.message : undefined 
            });
        }

        res.status(200).json({ message: 'If a user with that email exists, an OTP has been sent.' });
    } catch (err) {
        res.status(500).json({ 
            message: 'Something went wrong. Please try again later.', 
            error: process.env.NODE_ENV === 'development' ? err.message : undefined 
        });
    }
};

exports.resetPassword = async (req, res) => {
    try {
        const { email, otp, newPassword } = req.body;
        if (!email || !otp || !newPassword) {
            return res.status(400).json({ message: 'Email, OTP, and new password are required.' });
        }

        if (newPassword.length < 6) {
            return res.status(400).json({ message: 'Password must be at least 6 characters long.' });
        }

        const user = await RegisterModel.findOne({ email: email.trim().toLowerCase() });
        if (!user || user.resetOTP !== parseInt(otp) || Date.now() > user.resetOTPExpiry) {
            if (user) {
                user.resetOTP = user.resetOTPExpiry = undefined;
                await user.save();
            }
            return res.status(400).json({ message: 'Invalid or expired OTP.' });
        }

        user.password = await bcrypt.hash(newPassword, 10);
        user.resetOTP = user.resetOTPExpiry = undefined;
        await user.save();

        res.status(200).json({ message: 'Password reset successful.' });
    } catch (err) {
        res.status(500).json({ 
            message: 'Something went wrong. Please try again later.', 
            error: process.env.NODE_ENV === 'development' ? err.message : undefined 
        });
    }
};
