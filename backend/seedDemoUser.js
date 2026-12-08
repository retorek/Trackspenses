// Creates a demo account with two months of realistic expenses, for presentations.
// Run with: npm run seed
// The months follow today's date (previous month + current month up to today).
// Running it again rebuilds the demo account; other accounts are never touched.

const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const User = require("./models/User");
const Expense = require("./models/Expense");
const Report = require("./models/Report");
const Request = require("./models/Request");
const { updateReportOnAdd } = require("./services/UpdateReportOnAdd");

// Login of the demo account (fake data only, change it if the app goes online)
const DEMO_USER = {
    name: "Yasmine Demo",
    email: "demo@trackspenses.test",
    password: "Demo-Showcase-2026",
};

const OPENING_BALANCE = 900;
const MONTHLY_SALARY = 2800;

// Each line: [day of month, category, amount, description]
const PREVIOUS_MONTH = [
    [1, "Bills", 850, "Rent"],
    [1, "Transport", 45, "Monthly metro pass"],
    [2, "Savings", 300, "Transfer to savings"],
    [2, "Groceries", 86.35, "Weekly groceries"],
    [2, "Food", 4.5, "Coffee"],
    [3, "Food", 12.8, "Lunch at work"],
    [3, "Entertainment", 13.99, "Streaming subscription"],
    [5, "Bills", 39.99, "Internet"],
    [6, "Bills", 25, "Phone plan"],
    [6, "Transport", 52.3, "Fuel"],
    [7, "Food", 38, "Dinner with friends"],
    [8, "Food", 4.5, "Coffee"],
    [9, "Utilities", 64.2, "Electricity"],
    [9, "Groceries", 72.1, "Weekly groceries"],
    [10, "Health", 35, "Gym membership"],
    [11, "Entertainment", 18, "Cinema"],
    [12, "Food", 11.5, "Lunch at work"],
    [13, "Transport", 14.5, "Taxi"],
    [14, "Utilities", 28.4, "Water"],
    [15, "Investment", 100, "Index fund"],
    [15, "Food", 22.4, "Pizza night"],
    [16, "Groceries", 94.6, "Weekly groceries"],
    [17, "Health", 18.7, "Pharmacy"],
    [18, "Clothes", 69.9, "Running shoes"],
    [19, "Food", 13.2, "Lunch at work"],
    [20, "Transport", 55.1, "Fuel"],
    [21, "Food", 46.5, "Restaurant"],
    [22, "Miscellaneous", 30, "Birthday gift"],
    [23, "Groceries", 68.25, "Weekly groceries"],
    [24, "Transport", 9.8, "Taxi"],
    [25, "Entertainment", 24, "Bowling"],
    [26, "Food", 9.8, "Bakery"],
    [28, "Food", 18.6, "Takeaway"],
    [29, "Groceries", 41.3, "Top-up shopping"],
];

const CURRENT_MONTH = [
    [1, "Bills", 850, "Rent"],
    [1, "Transport", 45, "Monthly metro pass"],
    [1, "Food", 5.2, "Coffee"],
    [2, "Savings", 300, "Transfer to savings"],
    [3, "Groceries", 91.8, "Weekly groceries"],
    [3, "Entertainment", 13.99, "Streaming subscription"],
    [4, "Food", 13.4, "Lunch at work"],
    [5, "Bills", 39.99, "Internet"],
    [6, "Bills", 25, "Phone plan"],
    [6, "Miscellaneous", 18, "Haircut"],
    [7, "Food", 27, "Brunch"],
    [8, "Transport", 54.75, "Fuel"],
    [9, "Utilities", 71.85, "Electricity"],
    [10, "Health", 35, "Gym membership"],
    [10, "Groceries", 66.45, "Weekly groceries"],
    [11, "Food", 4.8, "Coffee"],
    [13, "Food", 12.9, "Lunch at work"],
    [14, "Utilities", 27.1, "Water"],
    [14, "Entertainment", 95, "Concert tickets"],
    [15, "Investment", 100, "Index fund"],
    [15, "Transport", 12, "Taxi"],
    [17, "Groceries", 88.9, "Weekly groceries"],
    [18, "Food", 19.5, "Pizza night"],
    [19, "Health", 80, "Dentist"],
    [21, "Entertainment", 21, "Cinema"],
    [21, "Food", 33.75, "Restaurant"],
    [22, "Transport", 58.2, "Fuel"],
    [23, "Clothes", 129, "Winter jacket"],
    [24, "Groceries", 74.15, "Weekly groceries"],
    [25, "Food", 11.2, "Bakery"],
    [26, "Miscellaneous", 24.5, "Household items"],
    [27, "Entertainment", 59.99, "Video game"],
    [28, "Food", 16.4, "Takeaway"],
];

const run = async () => {
    await mongoose.connect(process.env.URL);

    // Remove an earlier version of the demo account (and only this account)
    const old = await User.findOne({ email: DEMO_USER.email });
    if (old) {
        await Expense.deleteMany({ userId: old._id });
        await Report.deleteMany({ userId: old._id });
        await Request.deleteMany({ userId: old._id });
        await User.deleteOne({ _id: old._id });
    }

    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();

    // Expense dates are stored at midnight UTC, like the application does
    const toExpenses = (lines, monthIndex, lastDay) =>
        lines
            .filter(([day]) => day <= lastDay)
            .map(([day, category, amount, description]) => ({
                category,
                amount,
                description,
                date: new Date(Date.UTC(year, monthIndex, day)),
            }));

    // Days that do not exist in a shorter month are skipped
    const previousDays = new Date(year, month, 0).getDate();
    const expenses = [
        ...toExpenses(PREVIOUS_MONTH, month - 1, previousDays),
        ...toExpenses(CURRENT_MONTH, month, today.getDate()),
    ];

    // Two salaries received, minus everything spent
    const spent = expenses.reduce((total, expense) => total + expense.amount, 0);
    const balance = Math.round((OPENING_BALANCE + 2 * MONTHLY_SALARY - spent) * 100) / 100;

    const user = await User.create({
        name: DEMO_USER.name,
        email: DEMO_USER.email,
        password: await bcrypt.hash(DEMO_USER.password, await bcrypt.genSalt(10)),
        role: "user",
        balance,
    });

    await Expense.insertMany(expenses.map((expense) => ({ ...expense, userId: user._id })));

    // Monthly reports are built by the same code as in the application
    for (const monthIndex of [month - 1, month]) {
        await updateReportOnAdd(String(user._id), new Date(year, monthIndex, 15));
    }

    console.log(`Demo account ready: ${DEMO_USER.email}`);
    console.log(`${expenses.length} expenses, balance ${balance}`);
};

run()
    .catch((error) => {
        console.error("Could not create the demo account:", error.message);
        process.exitCode = 1;
    })
    .finally(() => mongoose.disconnect());
