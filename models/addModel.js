/* Food Form Page
module.exports.addFood = (req,res) => {

   res.render("add-food")
}


const { createConnection, getConnection } = require('../database/db');



module.exports.showAddForm = (req, res) => {
  res.render("add-food"); 
};

module.exports.createFood = async (req, res) => {
  try {
    const db = await getConnection();
    const foodData = {
      name: req.body.name,
      price: parseInt(req.body.price),
      category: req.body.category,
      description: req.body.description,
      image: req.body.image
    };

    await db.collection("foods").insertOne(foodData);
    res.redirect("/foods"); 
  } catch (err) {
    console.error("Error adding food:", err);
    res.status(500).send(" Error");
  }
};*/


const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema({
    name: String,
    price: Number,
    category: String,
    description: String,
    image: String
});

const Food = mongoose.model("Food", foodSchema);

module.exports = Food;

