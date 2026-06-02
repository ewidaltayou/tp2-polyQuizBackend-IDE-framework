import mongoose from "mongoose";
import dotenv from "dotenv";
import Question from "./src/models/Question.js";

dotenv.config();

const questions = [
  {
    category: "F1",
    text: "Qui a gagné le championnat F1 2021 ?",
    options: ["Hamilton", "Verstappen", "Vettel"],
    correctAnswer: "Verstappen"
  },
  {
    category: "Manga",
    text: "Qui est le héros de Naruto ?",
    options: ["Sasuke", "Naruto", "Kakashi"],
    correctAnswer: "Naruto"
  }
  // ➜ ajoute au moins 10 questions
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Question.deleteMany();
    await Question.insertMany(questions);

    console.log("Seed terminé !");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedDB();