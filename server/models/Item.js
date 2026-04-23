const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    bulkThreshold: { type: Number, default: 0 },
    bulkDiscountPercent: { type: Number, default: 0 },
    isTaxable: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Item', itemSchema);
