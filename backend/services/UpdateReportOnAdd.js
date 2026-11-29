const Report = require("../models/Report");
const Expense = require("../models/Expense");

const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

// Report key for a date, e.g. "January - 2025" (shared by the other report files)
const getMonthKey = (date) => `${months[date.getMonth()]} - ${date.getFullYear()}`;

// Rebuilds one monthly report from the saved expenses (the source of truth),
// so totals can never drift and an empty month leaves no report behind.
const rebuildReport = async (userId, date) => {
    const monthKey = getMonthKey(date);
    const expenses = await Expense.find({
        userId: userId,
        date: {
            $gte: new Date(date.getFullYear(), date.getMonth(), 1),
            $lt: new Date(date.getFullYear(), date.getMonth() + 1, 1),
        },
    });

    if (expenses.length === 0) {
        await Report.deleteOne({ userId: userId, month: monthKey });
        return;
    }

    let totalSpent = 0;
    const amounts = new Map(); // category -> amount
    for (const { category, amount } of expenses) {
        totalSpent += amount;
        amounts.set(category, (amounts.get(category) || 0) + amount);
    }

    const categories = new Map();
    for (const [category, amount] of amounts) {
        categories.set(category, { amount, percentage: (amount / totalSpent) * 100 });
    }

    // upsert: creates the report if it does not exist yet
    await Report.updateOne(
        { userId: userId, month: monthKey },
        { $set: { totalSpent, categories } },
        { upsert: true }
    );
};

// Last pending update of each report. Updates of the same report run one after the other,
// otherwise two simultaneous requests could overwrite each other.
// (Enough for a single server process.)
const queues = new Map();

const updateReportOnAdd = (userId, date) => {
    const key = `${userId}:${getMonthKey(date)}`;
    const previous = queues.get(key) || Promise.resolve();
    const next = previous
        .catch(() => {}) // a failed update must not block the following ones
        .then(() => rebuildReport(userId, date))
        .finally(() => {
            if (queues.get(key) === next) queues.delete(key);
        });
    queues.set(key, next);
    return next;
};

module.exports = { updateReportOnAdd, getMonthKey };
