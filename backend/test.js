// Simulate the expense date input and the adjustment
function testDateHandling(inputDate) {
    let expense = {};

    if (!inputDate) {
        expense.date = new Date().toISOString().split('T')[0]; // Get current date in "yyyy-MM-dd" format
    } else {
        // Create a date object directly with the user's date input and set the time to midnight in local time
        expense.date = new Date(inputDate + 'T00:00:00'); // This ensures the time is treated as midnight local time
        expense.date.setMinutes(expense.date.getMinutes() - expense.date.getTimezoneOffset()); // Adjust the time to remove UTC shift
    }

    return expense.date;
}

// Test cases
const inputDate = '2024-12-01'; // Test input
const resultDate = testDateHandling(inputDate);

console.log('Input Date:', inputDate);
console.log('Stored Date:', resultDate.toISOString().split('T')[0]); // Show the date in "yyyy-MM-dd" format
