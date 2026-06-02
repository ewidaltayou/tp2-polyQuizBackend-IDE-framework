import User from "../models/User.js";

export const updateScore = async (req, res) => {
  const { score } = req.body;

  const user = await User.findById(req.user._id);

  if (!user) return res.status(404).json({ message: "Utilisateur introuvable" });

  if (score > user.bestScore) {
    user.bestScore = score;
    await user.save();
  }

  res.json({ message: "Score mis à jour", bestScore: user.bestScore });
};

export const leaderboard = async (req, res) => {
  const users = await User.find()
    .sort({ bestScore: -1 })
    .limit(10)
    .select("pseudo bestScore");

  res.json(users);
};