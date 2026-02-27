import express from "express";
import incomeModel from "../../../models/income.model";
import auth from "../../../middleware/auth";
import mongoose from "mongoose";

const router = express.Router();

router.post("/", auth, async (req: any, res) => {
  try {
    const { title, amount, date } = req.body;

    await incomeModel.create({
      userId: req.user.id,
      title,
      amount,
      ...(date ? { date: new Date(date) } : {}),
    });

    res.json({ message: "Income added" });
  } catch (error) {
    res.status(500).json({ error: "Failed to add income" });
  }
});

router.get("/", auth, async (req: any, res) => {
  try {
    const incomes = await incomeModel
      .find({ userId: req.user.id })
      .sort({ date: 1 });
    res.json(incomes);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch income" });
  }
});

router.delete("/:id", auth, async (req: any, res) => {
  try {
    const id = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid id" });
    }

    const deleted = await incomeModel.findOneAndDelete({
      _id: id,
      userId: req.user.id,
    });

    if (!deleted) {
      return res.status(404).json({ error: "Income not found" });
    }

    res.json({ message: "Income deleted" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete income" });
  }
});

export default router;
