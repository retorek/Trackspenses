const express = require("express");
const expenseRoute = express.Router();
const isAuth = require("../middleware/isAuth")

const {
    getExpenses,
    addExpense, 
    deleteExpense,
} = require("../Controllers/expenseController")

expenseRoute.get("/expenses", isAuth, getExpenses)
expenseRoute.post("/expenses", isAuth, addExpense)
expenseRoute.delete("/expenses", isAuth, deleteExpense)

module.exports = expenseRoute