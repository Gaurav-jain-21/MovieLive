require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const User = require("../models/User");

const seedAdmin = async () => {
  await connectDB();
  const email = process.env.ADMIN_EMAIL.toLowerCase().trim();
  let admin = await User.findOne({ email }).select("+password");

  if (admin) {
    admin.role = "admin";
    admin.isBlocked = false;
    await admin.save();
  } else {
    admin = await User.create({
      name: process.env.ADMIN_NAME,
      email,
      password: process.env.ADMIN_PASSWORD,
      role: "admin",
    });
  }

  console.log("Admin ready:", admin.email);
  await mongoose.disconnect();
};

seedAdmin().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect();
  process.exit(1);
});
