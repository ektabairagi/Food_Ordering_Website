
/*const { ObjectId } = require('mongodb');
const { getConnection } = require("../database/db");

const showAddForm = (req, res) => {
    res.render("add-food");
};

const createFood = async (req, res) => {
    try {
        const db = getConnection();
        const foodData = {
            name: req.body.name,
            price: parseFloat(req.body.price),
            category: req.body.category,
            description: req.body.description,
            image: req.body.image 
        };
        await db.collection("foods").insertOne(foodData);
        res.redirect("/foods");
    } catch (err) {
        console.error("Error  food:", err);
        res.status(500).send(" Error");
    }
};

const showAllFoods = async (req, res) => {
    try {
        const db = getConnection();
        const allFood = await db.collection("foods").find().toArray();
        res.render("foods", { allFoods: allFood });
    } catch (err) {
        console.error("Error  foods:", err);
        res.status(500).send(" Error");
    }
};


const deleteFood = async (req, res) => {
    try {
        const db = await getConnection();
        const id = req.params.id;

        await db.collection("foods").deleteOne({ _id: new ObjectId(id) });

        console.log("Deleted food with ID:", id);
        res.redirect("/foods");
    } catch (err) {
        console.error("Error:", err);
        res.status(500).send(" Error");
    }
};


module.exports = {
    showAddForm,
    createFood,
      showAllFoods, 
    deleteFood
};*/


/*================mongoose================*/
const Food = require("../models/addModel"); // 👈 Ye mongoose model import karo

const showAddForm = (req, res) => {
    res.render("add-food");
};

const createFood = async (req, res) => {
    try {
        const foodData = {
            name: req.body.name,
            price: parseFloat(req.body.price),
            category: req.body.category,
            description: req.body.description,
            image: req.body.image 
        };

        const newFood = new Food(foodData);
        await newFood.save(); // 👈 Mongoose ka save()

        res.redirect("/foods");
    } catch (err) {
        console.error("Error creating food:", err);
        res.status(500).send("Error creating food");
    }
};

const showAllFoods = async (req, res) => {
    try {
        const allFoods = await Food.find(); // 👈 Mongoose find()

        res.render("foods", { allFoods }); // 👈 Send to HBS
    } catch (err) {
        console.error("Error fetching foods:", err);
        res.status(500).send("Error fetching foods");
    }
};

const deleteFood = async (req, res) => {
    try {
        const id = req.params.id;
        await Food.findByIdAndDelete(id); // 👈 Mongoose delete

        res.redirect("/foods");
    } catch (err) {
        console.error("Error deleting food:", err);
        res.status(500).send("Error deleting food");
    }
};

module.exports = {
    showAddForm,
    createFood,
    showAllFoods,
    deleteFood
};
