const Report = require("../models/Report");

const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

const updateReportOnAdd = async (userId, amount, category, date) => {
    const month = months[date.getMonth()];
    const year = date.getFullYear();

    const monthKey = `${month} - ${year}`;

    try {
        let report = await Report.findOne({ userId: userId, month: monthKey });

        if (!report) {
            report = new Report({
                userId: userId,
                month: monthKey,
                totalSpent: 0,
                categories: new Map(),
            });
        }

        report.totalSpent += amount;

        const currentCategoryAmount = report.categories.get(category)?.amount || 0;
        report.categories.set(category, {
            amount: currentCategoryAmount + amount,
            percentage: 0, 
        });

        for (const [cat, data] of report.categories.entries()) {
            data.percentage = (data.amount / report.totalSpent) * 100;
            report.categories.set(cat, data);
        }

        await report.save();
        console.log("Report updated successfully.");
    } catch (error) {
        console.error(`---Error--- ${error}`);
        throw error;
    }
};

module.exports = { updateReportOnAdd };
