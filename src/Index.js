const express = require("express")
const path = require("path")
const hbs = require("hbs");
const dotenv = require("dotenv");
dotenv.config();

const {createConnection} = require("../database/db")
const userRoute = require("../routes/userRoute");
const addRoute = require('../routes/addRoute');




//const { createConnection } = require("mongoose");


const app = express();

//paths
const staticPath = path.join(__dirname, "../public");
const partialsPath = path.join(__dirname, "../views/partials");

//view engine
app.set("view engine", "hbs");
hbs.registerPartials(partialsPath);

//Middleware
app.use(express.urlencoded({extended: true}));
app.use(express.static(staticPath));
app.use(userRoute)
app.use(addRoute);




//DB connection
createConnection();

//server

app.listen(process.env.PORT,() =>{
    console.log("Server has been created at http://localhost:3000/");
})