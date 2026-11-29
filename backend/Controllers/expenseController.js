const Expense = require("../models/Expense")
const User = require("../models/User")
const Report = require("../models/Report")

const {categorize} = require("../services/categorize")

const {updateReportOnAdd, getMonthKey} = require("../services/UpdateReportOnAdd")
const {updateReportOnDelete} = require('../services/UpdateReportOnDelete')

const {createAnalyticsMoM} = require("../services/createAnalyticsMoM")
const {generateMoM} = require("../services/llmCall_generateMoM")

const {createAnalyticsM} = require("../services/createAnalyticsM")
const {generateM} = require("../services/llmCall_generateM")

const getExpenses = async (req, res) => {
    let fromDate
    let toDate
    if(!req.query.from || !req.query.to){
        // Default range: the current month
        const now = new Date();
        fromDate = new Date(now.getFullYear(), now.getMonth(), 1);
        toDate = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59, 999);
    }else{
        fromDate = new Date(req.query.from);
        toDate = new Date(req.query.to);
        if(isNaN(fromDate) || isNaN(toDate)){
            return res.status(400).json({message: "Invalid date range."})
        }
        // Include the whole last day (and only that day)
        toDate = new Date(toDate.getFullYear(), toDate.getMonth(), toDate.getDate(), 23, 59, 59, 999)
    }
    try{
        const {id} = req.user;
        const expenses = await Expense.find({
            userId: id,
            date: {
                $gte: fromDate,
                $lte: toDate,
            },
        });
        // No expenses is a valid (empty) answer, not an error
        const categories = categorize(expenses)
        return res.status(200).json(({message: expenses.length === 0 ? "No registered expenses." : "Expensers retrieved.", expenses: expenses, categories: categories}))
    }catch(error){
        console.log(error)
        return res.status(500).json({message: "Got error extracting expenses, retry later."})
    }
}


const addExpense = async (req, res) => {
    const {id}= req.user;
    // Only take the fields we expect from the client (userId always comes from the token)
    const {category, amount, description, date} = req.body;
    let expense = null;
    let balanceUpdated = false;
    try{
        // Validate input
        const numericAmount = Number(amount)
        if(typeof category !== "string" || !category.trim() || !Number.isFinite(numericAmount) || numericAmount <= 0){
            return res.status(400).json({message: "A category and a positive amount are required."})
        }
        let expenseDate = new Date()
        if(date){
            expenseDate = new Date(date + 'T00:00:00');
            if(isNaN(expenseDate)){
                return res.status(400).json({message: "Invalid date."})
            }
            expenseDate.setMinutes(expenseDate.getMinutes() - expenseDate.getTimezoneOffset());
        }

        expense = await new Expense({
            userId: id,
            category: category.trim(),
            amount: numericAmount,
            description: typeof description === "string" ? description : "",
            date: expenseDate,
        }).save()

        // Atomic balance update
        await User.updateOne({"_id": id}, {$inc: {balance: -expense.amount}})
        balanceUpdated = true;

        // Awaited: if the report fails, everything is rolled back below
        await updateReportOnAdd(id, expense.date)
        res.status(200).json({message: "Expense added successfully."})
    }catch(error){
        console.log(error)
        // Roll back what was already done so data stays consistent
        if(expense){
            await Expense.findByIdAndDelete(expense._id)
            if(balanceUpdated){
                await User.updateOne({"_id": id}, {$inc: {balance: expense.amount}})
            }
        }
        res.status(500).json({message: "Got error while adding the expense, retry later."})
    }
}

const deleteExpense = async (req, res) => {
    const {id} = req.user;
    const expenseId = req.body.id;
    try{
        // Only the owner can delete the expense. Find and delete in one step, so two
        // simultaneous requests cannot both refund the same expense.
        const expense = await Expense.findOneAndDelete({_id: expenseId, userId: id});
        if(!expense){
            return res.status(404).json({message: "Expense not found."})
        }

        // Give the money back (atomic)
        await User.updateOne({"_id": id}, {$inc: {balance: expense.amount}})
        await updateReportOnDelete(id, expense.date)
        res.status(200).json({message: "Expense deleted successfully."})
    }catch(error){
        console.log(error)
        // Invalid ids (CastError) are a client mistake
        if(error.name === "CastError"){
            return res.status(400).json({message: "Invalid expense id."})
        }
        return res.status(500).json({message: "Got error deleting the expense, retry later."})
    }
};

const getMonthlyReports = async (req, res) => {
    const {id} = req.user;

    try{
        // Empty list is a valid answer; the frontend shows an empty state
        const reports = await Report.find({userId: id})
        return res.status(200).json({message: "Monthly reports retrieved successfully.", reports: reports})
    }catch(error){
        console.log(`---Error--- ${error}`)
        res.status(500).json({message: "Got error on retrieving monthly reports."})
    }
}

const getAnalytics = async (req, res) => {
    const {id} = req.user;

    // Previous month computed with a real date (works in January too)
    const now = new Date();
    const actMonthKey = getMonthKey(now);
    const prevMonthKey = getMonthKey(new Date(now.getFullYear(), now.getMonth() - 1, 1));

    try{
        const actReport = await Report.findOne({userId: id, month: actMonthKey});
        const prevReport = await Report.findOne({userId: id, month: prevMonthKey});

        if(!prevReport && !actReport){
            return res.status(200).json({message: "There's no previous monthly report to reference on the behavioral spending."})
        }
        if(!actReport){
            const analytics = createAnalyticsM(prevReport);
            const suggestions = await generateM(analytics)
            return res.status(200).json({message: "Analytics and suggestions based on previous month spending, no spending report found for this month.", analytics, suggestions})
        }
        if(!prevReport){
            const analytics = createAnalyticsM(actReport);
            const suggestions = await generateM(analytics)
            return res.status(200).json({message: "Analytics and suggestions based on this month spending, no spending for the previous month.", analytics, suggestions})
        }
        const analytics = createAnalyticsMoM(actReport, prevReport)
        const suggestions = await generateMoM(analytics)
        return res.status(200).json({message: "Analytics and suggestions based on month-to-month spending.", analytics, suggestions})
    }catch(error){
        console.log(`---Error--- ${error}`)
        res.status(500).json({message: "Got error on retrieving suggestions."})
    }
}

module.exports = {getExpenses, addExpense, deleteExpense, getMonthlyReports, getAnalytics}
