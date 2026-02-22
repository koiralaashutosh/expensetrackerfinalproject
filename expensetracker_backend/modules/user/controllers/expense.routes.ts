import express from "express";
import expenseModel from "../../../models/expense.model";
import auth from "../../../middleware/auth";

const router = express.Router();

/* ADD EXPENSE */
router.post("/", auth, async (req: any, res) => {
  try {
    const { title, amount } = req.body;

    await expenseModel.create({
      userId: req.user.id,
      title,
      amount,
    });

    res.json({ message: "Expense added" });
  } catch (error) {
    res.status(500).json({ error: "Failed to add expense" });
  }
});

/* GET EXPENSE */
router.get("/", auth, async (req: any, res) => {
  try {
    const expenses = await expenseModel.find({ userId: req.user.id });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch expenses" });
  }
});

export default router;
