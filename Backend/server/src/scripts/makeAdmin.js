import mongoose from "mongoose";
import User from "../models/user.model.js";
import "dotenv/config";

const email = process.argv[2];

if (!email) {
  console.log("Usage: node makeAdmin.js subhan123@gmail.com");
  process.exit(1);
}

await mongoose.connect(process.env.MONGODB_URI);
const user = await User.findOneAndUpdate({ email }, { role: "admin" }, { new: true });

if (!user) {
  console.log("User not found");
} else {
  console.log(`✅ ${user.name} is now an admin`);
}

await mongoose.disconnect();