import Question from "../models/Question.js";

export const getQuestions = async (req, res) => {
  const questions = await Question.find();
  res.json(questions);
};