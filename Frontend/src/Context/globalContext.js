import React from "react";
import {useState, useContext} from "react";
import axios from "axios";
import Expenses from "../Components/Expenses/expenses";
const BASE_URL = "http://localhost:5000/api/v1/";

const GlobalContext = React.createContext()

export const GlobalProvider = ({ children }) => {
    const [incomes,setIncomes] = useState([]);
    const [expenses,setExpenses] = useState([]);
    const [error,setError] = useState(null);
    const [budget, setBudget] = useState(null);
    const [monthlyExpense, setMonthlyExpense] = useState(0);


    const addIncome = async (income) => {
        const response = await axios.post(`${BASE_URL}add-income`, income)
            .catch((err) =>{
                setError(err.response.data.message)
            })
        getIncomes()
    }
    const getIncomes = async () => {
        const response = await axios.get(`${BASE_URL}get-incomes`)
        setIncomes(response.data)
        console.log(response.data)
    }
    const deleteIncome = async(id) =>{
        const res = await axios.delete(`${BASE_URL}delete-income/${id}`)
        getIncomes()
    }

    const totalIncome = () =>{
        let totalIncome = 0;
        incomes.forEach((income) =>{
            totalIncome=totalIncome+income.amount;
        })
        return totalIncome;
    }
    const addExpense = async (expense) => {
        const response = await axios.post(`${BASE_URL}add-expense`, expense)
            .catch((err) =>{
                setError(err.response.data.message)
            })
        getExpenses()
        const now = new Date()
        getMonthlyExpenses(now.getMonth() + 1, now.getFullYear())
    }
    const getExpenses = async () => {
        const response = await axios.get(`${BASE_URL}get-expenses`)
        setExpenses(response.data)
        console.log(response.data)
    }
    const deleteExpense = async(id) =>{
        const res = await axios.delete(`${BASE_URL}delete-expense/${id}`)
        getExpenses()
        const now = new Date()
        getMonthlyExpenses(now.getMonth() + 1, now.getFullYear())
    }

    const totalExpenses = () =>{
        let totalExpenses = 0;
        expenses.forEach((expense) =>{
            totalExpenses=totalExpenses+expense.amount;
        })
        return totalExpenses;
    }
    const totalBalance=()=>{
        return totalIncome() - totalExpenses();
    }

    const transactionHistory=()=>{
        const history=[...incomes,...expenses]
        history.sort((a,b)=>{
            return new Date(b.createdAt) - new Date(a.createdAt)
        })
        return history.slice(0, 3)
    }

    const setMonthlyBudget = async (month, year, amount) => {
        try {
            const response = await axios.post(`${BASE_URL}set-budget`, {
                month,
                year,
                amount
            })
            await getMonthlyBudget(month, year)
            return response.data
        } catch (err) {
            setError(err.response?.data?.message || "Failed to set budget")
            return null
        }
    }

    const getMonthlyBudget = async (month, year) => {
        try {
            const response = await axios.get(`${BASE_URL}get-budget`, {
                params: { month, year }
            })
            setBudget(response.data.budget)
            return response.data.budget
        } catch (err) {
            setError(err.response?.data?.message || "Failed to get budget")
            return null
        }
    }

    const getMonthlyExpenses = async (month, year) => {
        try {
            const response = await axios.get(`${BASE_URL}get-monthly-expenses`, {
                params: { month, year }
            })
            setMonthlyExpense(response.data.totalExpense)
            return response.data.totalExpense
        } catch (err) {
            setError(err.response?.data?.message || "Failed to get monthly expenses")
            return 0
        }
    }

    const getBudgetUsagePercentage = () => {
        if (!budget || budget.amount === 0) return 0
        return (monthlyExpense / budget.amount) * 100
    }

    const getRemainingBudget = () => {
        if (!budget) return 0
        return budget.amount - monthlyExpense
    }

    const isBudgetWarning = () => {
        const percentage = getBudgetUsagePercentage()
        return percentage >= 80 && percentage < 100
    }

    const isBudgetExceeded = () => {
        const percentage = getBudgetUsagePercentage()
        return percentage >= 100
    }

    return (
        <GlobalContext.Provider value={{
            addIncome,
            getIncomes,
            incomes,
            expenses,
            deleteIncome,
            totalIncome,
            addExpense,
            deleteExpense,
            getExpenses,
            totalExpenses,
            totalBalance,
            transactionHistory,
            error,setError,
            budget,
            monthlyExpense,
            setMonthlyBudget,
            getMonthlyBudget,
            getMonthlyExpenses,
            getBudgetUsagePercentage,
            getRemainingBudget,
            isBudgetWarning,
            isBudgetExceeded
        }}>
            {children}
        </GlobalContext.Provider>
    )
}

export const useGlobalContext = () => {
    return useContext(GlobalContext);
}