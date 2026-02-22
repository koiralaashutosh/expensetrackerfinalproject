import express from "express";
import incomeModel from "../../../models/income.model";
import expenseModel from "../../../models/expense.model";
import auth from "../../../middleware/auth";

const router = express.Router();

router.get("/", auth, async (req: any, res) => {
  try {
    const incomes = await incomeModel.find({ userId: req.user.id });
    const expenses = await expenseModel.find({ userId: req.user.id });

    const totalIncome = incomes.reduce(
      (acc: number, curr: any) => acc + curr.amount,
      0,
    );

    const totalExpense = expenses.reduce(
      (acc: number, curr: any) => acc + curr.amount,
      0,
    );

    res.json({
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense,
      incomes,
      expenses,
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to load dashboard" });
  }
});

export default router;
