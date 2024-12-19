const Expense = require("../models/Expense")
const User = require("../models/User")
const Report = require("../models/Report")

const {categorize} = require("../services/categorize")

const {updateReportOnAdd} = require("../services/UpdateReportOnAdd")
const {updateReportOnDelete} = require('../services/UpdateReportOnDelete')

const {createAnalyticsMoM} = require("../services/createAnalyticsMoM")
const {generateMoM} = require("../services/llmCall_generateMoM")

const {createAnalyticsM} = require("../services/createAnalyticsM")
const {generateM} = require("../services/llmCall_generateM")

const getExpenses = async (req, res) => {
    var fromDate = new Date()
    var toDate = new Date()
    if(!req.query.from || !req.query.to){    
        const now = new Date();
        const year = now.getFullYear();
        const month = now.getMonth();

        fromDate = new Date(year, month, 1);
        toDate = new Date(year, month + 1, 0, 23, 59, 59, 999);
    }else{
        fromDate = new Date(req.query.from);
        toDate = new Date(req.query.to)
        const year = toDate.getFullYear()
        const month = toDate.getMonth()
        const day = toDate.getDate()
        toDate = new Date(year, month, day + 1, 23, 59, 59, 999)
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
        if(expenses.length == 0){
            return res.status(404).json({message: "No registred expenses."})
        }
        const categories = categorize(expenses)
        //console.log(await call(categories))
        return res.status(200).json(({message: "Expensers retrieved.", expenses: expenses, categories: categories}))
    }catch(error){
        console.log(error)            
        return res.status(500).json({message: "Got error extracting expenses, retry later."})
    }       
}


const addExpense = async (req, res) => {
    const {id}= req.user;
    var expense = req.body;
    try{
        if(!expense.date){
            expense.date = new Date()
        }else{
            expense.date = new Date(expense.date + 'T00:00:00'); 
            expense.date.setMinutes(expense.date.getMinutes() - expense.date.getTimezoneOffset());
        }
        expense = {...expense, userId: id}
        const newExpense = new Expense(expense)
        expense = await newExpense.save()
        const user = await User.findById(id)
        balance = user.balance
        await User.updateOne(
            {"_id": id},
            {$set: {balance: (balance - expense.amount)}}
        )
        updateReportOnAdd(id, expense.amount, expense.category, expense.date)
        res.status(200).json({message: "Expense added successfully."})
    }catch(error){
        await Expense.findByIdAndDelete(expense._id)
        console.log(error)
        res.status(500).json({message: "Got error while adding the expense, retry later."})
    }
}

const deleteExpense = async (req, res) => {
    const {id} = req.user;
    const expenseId = req.body.id;
    try{
        const expense = await Expense.findById(expenseId);
                                                                                                      
        const user = await User.findById(id)

        const balance = user.balance + Number(expense.amount)
        
        if(!expense){
            return res.status(404).json({message: "Expense not found."})
        }
        
        await Expense.findByIdAndDelete(expenseId)
        await User.updateOne(
            {"_id": id},
            {$set: {balance: balance}}
        )
        updateReportOnDelete(id, expense.amount, expense.category, expense.date)
        res.status(200).json({message: "Expense deleted successfully."})
    }catch(error){
        console.log(error)
        return res.status(401).json({message: "Got error deleting the expense, retry later."})
    }
};

const getMonthlyReports = async (req, res) => {
    const {id} = req.user;

    try{
        const reports = await Report.find({userId: id})

        if(reports.length === 0){
            res.status(400).json({message: "No monthly reports found."})
        }
        res.status(200).json({message: "Monthly reports retrieved successfully.", reports: reports})
    }catch(error){
        console.log(`---Error--- ${error}`)
        res.status(500).json({message: "Got error on retrieving monthly reports."})
    }
}

const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

const getAnalytics = async (req, res) => {
    const {id} = req.user;

    const date = new Date();

    const actMonth = months[date.getMonth()];
    const prevMonth = months[date.getMonth() - 1];

    const year = date.getFullYear();

    const actMonthKey = `${actMonth} - ${year}`;
    const prevMonthKey = `${prevMonth} - ${year}`;


    try{
        const actReport = await Report.findOne({userId: id, month: actMonthKey});
        const prevReport = await Report.findOne({userId: id, month: prevMonthKey});

        console.log(actReport, prevReport)

        if(!prevReport && !actReport){
            return res.status(401).json({message: "There's no previous monthly report to reference on the behavioral spending."})
        }
        if(!actReport){
            const analytics = createAnalyticsM(prevReport);
            const suggestions = await generateM(analytics)
            return res.status(200).json({message: "Analytics and suggestions based on previous month spending, no spending report found for this month.", analytics, suggestions})
        }
        if(actReport && !prevReport){
            const analytics = createAnalyticsM(actReport);
            const suggestions = await generateM(analytics)
            return res.status(200).json({message: "Analytics and suggestions based on this month spending, no spending for the previous month.", analytics, suggestions})
        }else if(actReport && prevReport){
            const analytics = createAnalyticsMoM(actReport, prevReport)
            const suggestions = await generateMoM(analytics)
            return res.status(200).json({message: "Analytics and suggestions based on month-to-month spending.", analytics, suggestions})
        }  
    }catch(error){
        console.log(`---Error--- ${error}`)
        res.status(500).json({message: "Got error on retrieving suggestions."})
    }
}

module.exports = {getExpenses, addExpense, deleteExpense, getMonthlyReports, getAnalytics}