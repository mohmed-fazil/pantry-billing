const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    items: [{
        itemId: { type: mongoose.Schema.Types.ObjectId, ref: 'Item' },
        name: String,
        quantity: Number,
        price: Number,
        discountApplied: Number,
        discountedSubtotal: Number
    }],
    totals: {
        subtotal: Number,
        totalDiscount: Number,
        taxAmount: Number,
        serviceCharge: Number,
        lateFee: Number,
        grandTotal: Number
    },
    timestamp: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
