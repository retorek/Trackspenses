const Report = require("../models/Report");

const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

const updateReportOnDelete = async (userId, amount, category, date) => {
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    const monthKey = `${month} - ${year}`;

    try {
        // Find the report for the user and month
        let report = await Report.findOne({ userId: userId, month: monthKey });
        if (!report) {
            console.warn("No report found for the specified user and month.");
            return;
        }

        // Update the total spent
        report.totalSpent -= amount;

        // If totalSpent is now zero, delete the report and return
        if (report.totalSpent <= 0) {
            await report.deleteOne();
            console.log("Report deleted as total spending reached zero.");
            return;
        }

        // Update the category spending
        const categoryData = report.categories.get(category);
        if (categoryData) {
            const newAmount = categoryData.amount - amount;
            if (newAmount > 0) {
                // Update category amount
                report.categories.set(category, {
                    amount: newAmount,
                    percentage: 0, // Placeholder for recalculation
                });
            } else {
                // Remove category if amount drops to zero or below
                report.categories.delete(category);
            }
        } else {
            console.warn(`Category '${category}' not found in the report.`);
        }

        // Recalculate percentages for all categories
        for (const [cat, data] of report.categories.entries()) {
            data.percentage = (data.amount / report.totalSpent) * 100;
            report.categories.set(cat, data);
        }

        // Save the updated report
        await report.save();
    } catch (error) {
        console.error(`---Error--- ${error}`);
        throw error;
    }
};

module.exports = { updateReportOnDelete };
