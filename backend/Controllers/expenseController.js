const Expense = require("../models/Expense")
const User = require("../models/User")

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
        console.log(fromDate, toDate)
        const {id} = req.user;
        console.log(id)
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
        return res.status(200).json(({message: "Expensers retrieved.", expenses: expenses}))
    }catch(error){
        console.log(error)            
        return res.status(401).json({message: "Got error extracting expenses, retry later."})
    }       
}


const addExpense = async (req, res) => {
    const {id}= req.user;
    var expense = req.body;
    try{
        if(!expense.date){
            expense.date = new Date()
        }
        expense = {...expense, userId: id}
        const newExpense = new Expense(expense)
        expense = await newExpense.save()
        const user = await User.findById(id)
        balance = user.balance
        console.log(user)
        await User.updateOne(
            {"_id": id},
            {$set: {balance: (balance - expense.amount)}}
        )
        res.status(200).json({message: "Expense added successfully."})
    }catch(error){
        await Expense.findByIdAndDelete(expense._id)
        console.log(error)
        res.status(401).json({message: "Got error while adding the expense, retry later."})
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
        res.status(200).json({message: "Expense deleted successfully."})
    }catch(error){
        console.log(error)
        return res.status(401).json({message: "Got error deleting the expense, retry later."})
    }
}

module.exports = {getExpenses, addExpense, deleteExpense}