const mongoose = require("mongoose");
require("dotenv").config();

// MongoDB Atlas connection
const mongoURI =
  "mongodb+srv://Shruti:Shruti%402305@cluster0.tmhmkxu.mongodb.net/?appName=Cluster0&compressors=zlib";

// Connect to MongoDB
mongoose
  .connect(mongoURI)
  .then(() => {
    console.log("Database connected");
  })
  .catch((err) => {
    console.error("Database connection error:", err);
  });

const db = mongoose.connection;

db.on("error", (error) => console.error("MongoDB Connection Error:", error));
db.once("open", () => console.log("Connected to MongoDB"));

module.exports = {
  connection: mongoose.connection,
};