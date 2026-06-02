import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  pseudo: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  bestScore: {
    type: Number,
    default: 0
  }
});

export default mongoose.model("User", userSchema);