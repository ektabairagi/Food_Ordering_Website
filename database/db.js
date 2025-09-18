
/*require("dotenv").config();

const { MongoClient } = require("mongodb");

let db;

const createConnection = async () => {
    try {
        const client = new MongoClient(process.env.MONGO_URI);
        await client.connect();
        db = client.db();
        console.log("MongoDB connected");
    } catch (error) {
        console.error("MongoDB connection error:", error);
    }
};

const getConnection = () => {
    if (!db) throw new Error("DB not initialized");
    return db;
};

module.exports = { createConnection, getConnection };*/



const mongoose = require("mongoose");
require("dotenv").config();

const createConnection = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true
        });
        console.log("MongoDB connected with Mongoose");
    } catch (error) {
        console.error("MongoDB connection error:", error);
    }
};

module.exports = { createConnection };
