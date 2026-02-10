const mongoose = require("mongoose");

function connectDB() {
  mongoose
    .connect(process.env.MONGO_URL)
    .then(() => {
      console.log("Captain MongoDB connected");
    })
    .catch((err) => {
      console.error("MongoDB connection error:", err);
    });
}
 module.exports = connectDB;