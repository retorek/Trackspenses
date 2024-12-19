const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true,
    },
    month: {
        type: String,
        required: true,
    },
    totalSpent: {
        type: Number,
        default: 0,
    },
    categories: {
        type: Map,
        of: new mongoose.Schema({
            amount: {
                type: Number,
                default: 0,
            },
            percentage: {
                type: Number,
                default: 0,
            },
        }),
        default: () => new Map()
    },
}, { timestamps: true });

module.exports = mongoose.model('Report', reportSchema, 'Report');
