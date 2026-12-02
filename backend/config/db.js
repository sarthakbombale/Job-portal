const mongoose = require("mongoose");

const connectDB = async () => {
  const uri = process.env.MONGO_URI;

  if (!uri) {
    throw new Error("MONGO_URI is not set in the environment");
  }

  try {
    await mongoose.connect(uri);
    console.log("MongoDB connected ✅");
  } catch (err) {
    console.log("DB Error:", err.message);
    throw err;
  }
};

module.exports = connectDB;