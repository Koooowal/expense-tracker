
const ExpenseSchema = require("../models/expenseModel");

// Add Expense
exports.addExpense = async (req, res) => {
    try {
        const { title, amount, category, description, date } = req.body;

        // Validate required fields
        if (!title || !description || !date || !category) {
            return res.status(400).json({
                message: "All fields are required!"
            });
        }

        // Validate amount
        const numericAmount = Number(amount);

        if (!Number.isFinite(numericAmount) || numericAmount < 0.01) {
            return res.status(400).json({
                message: "Amount must be at least 0.01!"
            });
        }

        // Validate date
        if (isNaN(new Date(date).getTime())) {
            return res.status(400).json({
                message: "Invalid transaction date!"
            });
        }

        const expense = new ExpenseSchema({
            title: title.trim(),
            amount: numericAmount,
            category,
            description: description.trim(),
            date
        });

        await expense.save();

        return res.status(200).json({
            message: "Expense added successfully"
        });

    } catch (error) {
        console.error("Add Expense Error:", error);

        if (error.name === "ValidationError") {
            return res.status(400).json({
                message: error.message
            });
        }

        return res.status(500).json({
            message: "Server Error"
        });
    }
};

// Get Expenses
exports.getExpenses = async (req, res) => {
    try {
        const expenses = await ExpenseSchema.find()
            .sort({ createdAt: -1 });

        return res.status(200).json(expenses);

    } catch (error) {
        console.error("Get Expenses Error:", error);

        return res.status(500).json({
            message: "Server Error"
        });
    }
};

// Delete Expense
exports.deleteExpense = async (req, res) => {
    try {
        const { id } = req.params;

        const expense = await ExpenseSchema.findByIdAndDelete(id);

        if (!expense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        return res.status(200).json({
            message: "Expense deleted successfully"
        });

    } catch (error) {
        console.error("Delete Expense Error:", error);

        return res.status(500).json({
            message: "Server Error"
        });
    }
};
