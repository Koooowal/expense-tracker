const router = require("express").Router();
const {addIncome,getIncomes, deleteIncome} = require("../controllers/income");
const {addExpense, getExpenses, deleteExpense} = require("../controllers/expense");
const {setBudget, getBudget, getMonthlyExpenses} = require("../controllers/budget");
const authMiddleware = require("../middleware/auth");

router.post('/add-income', authMiddleware, addIncome)
    .get('/get-incomes', authMiddleware, getIncomes)
    .delete('/delete-income/:id', authMiddleware, deleteIncome)
    .post('/add-expense', authMiddleware, addExpense)
    .get('/get-expenses', authMiddleware, getExpenses)
    .delete('/delete-expense/:id', authMiddleware, deleteExpense)
    .post('/set-budget', authMiddleware, setBudget)
    .get('/get-budget', authMiddleware, getBudget)
    .get('/get-monthly-expenses', authMiddleware, getMonthlyExpenses)

module.exports = router;