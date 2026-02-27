import express from "express";
import expenseModel from "../../../models/expense.model";
import auth from "../../../middleware/auth";
import mongoose from "mongoose";

const router = express.Router();

router.post("/", auth, async (req: any, res) => {
  try {
    const { title, amount, date } = req.body;

    await expenseModel.create({
      userId: req.user.id,
      title,
      amount,
      ...(date ? { date: new Date(date) } : {}),
    });

    res.json({ message: "Expense added" });
  } catch (error) {
    res.status(500).json({ error: "Failed to add expense" });
  }
});

router.get("/", auth, async (req: any, res) => {
  try {
    const expenses = await expenseModel
      .find({ userId: req.user.id })
      .sort({ date: 1 });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch expenses" });
  }
});

router.delete("/:id", auth, async (req: any, res) => {
  try {
    const id = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid id" });
    }

    const deleted = await expenseModel.findOneAndDelete({
      _id: id,
      userId: req.user.id,
    });

    if (!deleted) {
      return res.status(404).json({ error: "Expense not found" });
    }

    res.json({ message: "Expense deleted" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete expense" });
  }
});

export default router;
