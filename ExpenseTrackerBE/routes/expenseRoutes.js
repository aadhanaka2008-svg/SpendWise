
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    addExpense,
    getExpenses,
    updateExpense,
    deleteExpense
} = require("../controllers/expenseController");

// All expense routes require login
router.use(authMiddleware);

router.post("/add", addExpense);
router.get("/all", getExpenses);
router.put("/update/:id", updateExpense);
router.delete("/delete/:id", deleteExpense);

module.exports = router;
