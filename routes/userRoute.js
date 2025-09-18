const express = require("express");
const userRouter = express.Router();
const userController = require("../controllers/userController")
//const { registerUser, loginUser } = require("../controllers/userController");

userRouter.get("/", (req, res) => {
    res.render("index");
});
userRouter.get("/contact", (req, res) => {
    res.render("contact");
});


userRouter.get("/register",  userController.registerUser);
userRouter.post("/register", userController.addUser);
userRouter.get("/login",  userController.loginUser);
userRouter.post("/login", userController.handleLogin); 
userRouter.get("/contact",  userController.contactUser);
userRouter.get("/index", (req, res) => {
    res.render("index"); 
});

module.exports = userRouter;
