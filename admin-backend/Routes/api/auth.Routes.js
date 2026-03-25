const Router = require("express").Router();
const Register = require("../../controller/registeration");
const login = require("../../controller/login");
const { sendOTP, resetPassword } = require("../../controller/authcontroller");

Router.post("/register", Register);
Router.post("/login", login);
Router.post('/forgot-password', sendOTP);
Router.post('/reset-password', resetPassword);

module.exports = Router;
