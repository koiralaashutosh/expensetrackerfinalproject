import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import userRouter from "./modules/user/user.routes";
import incomeRouter from "./modules/user/controllers/income.routes";
import expenseRouter from "./modules/user/controllers/expense.routes";
import dashboardRouter from "./modules/user/controllers/dashboard.routes";

require("dotenv").config();

const server = express();

/* Middlewares */
server.use(express.json());
server.use(cors());

/* Routes */

server.use("/user", userRouter);
server.use("/income", incomeRouter);
server.use("/expense", expenseRouter);
server.use("/dashboard", dashboardRouter);

server.use("/", (req, res) => {
  res.json({ message: "Welcome to Expense Tracker API" });
});

/* Start Server */
server.listen(8000, async () => {
  console.log("Server started successfully!");

  try {
    if (!process.env.mongo_url) {
      throw new Error("mongo_url not found in .env file");
    }

    await mongoose.connect(process.env.mongo_url);
    console.log("Connected to database successfully");
  } catch (error) {
    console.error("Database connection failed:", error);
  }
});
