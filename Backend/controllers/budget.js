const BudgetSchema = require("../models/budgetModel")
const ExpenseSchema = require("../models/expenseModel")

exports.setBudget = async (req, res) => {
    const { month, year, amount } = req.body
    const userId = req.user._id
    
    try {
        if (!month || !year || amount === undefined) {
            return res.status(400).json({ message: "Month, year and amount are required!" })
        }
        if (amount < 0) {
            return res.status(400).json({ message: "Amount must be a non-negative number!" })
        }
        if (month < 1 || month > 12) {
            return res.status(400).json({ message: "Month must be between 1 and 12!" })
        }

        const existingBudget = await BudgetSchema.findOne({ userId, month, year })
        
        if (existingBudget) {
            existingBudget.amount = amount
            await existingBudget.save()
            return res.status(200).json({ message: "Budget updated successfully", budget: existingBudget })
        }

        const budget = BudgetSchema({
            userId,
            month,
            year,
            amount
        })
        
        await budget.save()
        res.status(200).json({ message: "Budget set successfully", budget })
    } catch (e) {
        console.log(e)
        if (e.code === 11000) {
            return res.status(400).json({ message: "Budget for this month already exists" })
        }
        res.status(500).json({ message: "Server Error" })
    }
}

exports.getBudget = async (req, res) => {
    const { month, year } = req.query
    const userId = req.user._id
    
    try {
        if (!month || !year) {
            return res.status(400).json({ message: "Month and year are required!" })
        }

        const budget = await BudgetSchema.findOne({ 
            userId, 
            month: parseInt(month), 
            year: parseInt(year) 
        })
        
        if (!budget) {
            return res.status(200).json({ budget: null, message: "No budget set for this month" })
        }
        
        res.status(200).json({ budget })
    } catch (e) {
        console.log(e)
        res.status(500).json({ message: "Server Error" })
    }
}

exports.getMonthlyExpenses = async (req, res) => {
    const { month, year } = req.query
    const userId = req.user._id
    
    try {
        if (!month || !year) {
            return res.status(400).json({ message: "Month and year are required!" })
        }

        const monthNum = parseInt(month)
        const yearNum = parseInt(year)
        
        const startDate = new Date(yearNum, monthNum - 1, 1)
        const endDate = new Date(yearNum, monthNum, 1)

        const expenses = await ExpenseSchema.find({
            userId,
            date: {
                $gte: startDate,
                $lt: endDate
            }
        })

        const totalExpense = expenses.reduce((sum, expense) => sum + expense.amount, 0)
        
        res.status(200).json({ 
            expenses,
            totalExpense,
            month: monthNum,
            year: yearNum
        })
    } catch (e) {
        console.log(e)
        res.status(500).json({ message: "Server Error" })
    }
}
