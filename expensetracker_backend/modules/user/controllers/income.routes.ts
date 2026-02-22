import express from "express";
import incomeModel from "../../../models/income.model";
import auth from "../../../middleware/auth";

const router = express.Router();

/* ADD INCOME */
router.post("/", auth, async (req: any, res) => {
  try {
    const { title, amount } = req.body;

    await incomeModel.create({
      userId: req.user.id,
      title,
      amount,
    });

    res.json({ message: "Income added" });
  } catch (error) {
    res.status(500).json({ error: "Failed to add income" });
  }
});

/* GET INCOME */
router.get("/", auth, async (req: any, res) => {
  try {
    const incomes = await incomeModel.find({ userId: req.user.id });
    res.json(incomes);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch income" });
  }
});

export default router;
