const express = require("express");
const expenseRoute = express.Router();
const isAuth = require("../middleware/isAuth")

const {
    getExpenses,
    addExpense, 
    deleteExpense,
    getMonthlyReports,
    getAnalytics
} = require("../Controllers/expenseController")

expenseRoute.get("/expenses", isAuth, getExpenses)
expenseRoute.post("/expenses", isAuth, addExpense)
expenseRoute.delete("/expenses", isAuth, deleteExpense)
expenseRoute.get("/expenses/reports", isAuth, getMonthlyReports)
expenseRoute.get("/expenses/analytics", isAuth, getAnalytics)

module.exports = expenseRoute