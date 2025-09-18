const express = require("express");
const router = express.Router();
const addController = require("../controllers/addController");
const { route } = require("./userRoute");

router.get("/add-food", addController.showAddForm);
router.post("/create-food", addController.createFood);
router.get("/foods", addController.showAllFoods);

router.get('/foods/cancel/:id', addController.deleteFood);

module.exports = router;

/*const express = require("express");
const router = express.Router();

const addController = require("../controllers/addController");

router.get("/add-food", addController.showAddForm);
router.post("/create-food", addController.createFood);
router.get("/foods", addController.showAllFoods);
router.get("/foods/cancel/:id", addController.deleteFood);

module.exports = router;*/

