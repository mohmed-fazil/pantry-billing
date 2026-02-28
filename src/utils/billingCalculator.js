export const calculateBill = (cartItems, pantryItems, orderTime = new Date()) => {
    let subtotal = 0;
    let totalDiscount = 0;
    let taxableAmount = 0;

    // Track quantities for combo discount later
    const itemQuantities = {};

    const processedItems = cartItems.map(cartItem => {
        const itemDef = pantryItems.find(p => p.id === cartItem.itemId);
        if (!itemDef) return null;

        itemQuantities[itemDef.name] = (itemQuantities[itemDef.name] || 0) + cartItem.quantity;

        let itemSubtotal = itemDef.price * cartItem.quantity;
        let itemDiscount = 0;

        // 1. Apply bulk discounts per item
        if (itemDef.bulkThreshold > 0 && cartItem.quantity >= itemDef.bulkThreshold) {
            itemDiscount = itemSubtotal * (itemDef.bulkDiscountPercent / 100);
        }

        const discountedItemSubtotal = itemSubtotal - itemDiscount;

        subtotal += itemSubtotal;
        totalDiscount += itemDiscount;

        if (itemDef.isTaxable) {
            taxableAmount += discountedItemSubtotal;
        }

        return {
            ...itemDef,
            quantity: cartItem.quantity,
            originalSubtotal: itemSubtotal,
            discountedSubtotal: discountedItemSubtotal,
            discountApplied: itemDiscount
        };
    }).filter(Boolean);

    // 2. Combo Discount: 2 Coffees + 1 Sandwich = 5% off on those items combined
    let comboDiscount = 0;
    const coffeeQty = itemQuantities['Coffee'] || 0;
    const sandwichQty = itemQuantities['Sandwich'] || 0;

    if (coffeeQty >= 2 && sandwichQty >= 1) {
        const coffeeDef = pantryItems.find(p => p.name === 'Coffee');
        const sandwichDef = pantryItems.find(p => p.name === 'Sandwich');

        if (coffeeDef && sandwichDef) {
            // Find the amounts already calculated to apply the extra 5%
            let comboEligibleAmount = 0;
            processedItems.forEach(pi => {
                if (pi.name === 'Coffee' || pi.name === 'Sandwich') {
                    comboEligibleAmount += pi.discountedSubtotal;
                }
            });

            comboDiscount = comboEligibleAmount * 0.05;
            totalDiscount += comboDiscount;

            // Deduct from taxable amount as well
            // Distributing combo discount proportionally to taxable amount isn't strictly defined,
            // but typically we can just apply combo discount to the overall taxable pool if those items were taxable.
            // Assuming Coffee and Sandwich are taxable:
            if (coffeeDef.isTaxable || sandwichDef.isTaxable) {
                taxableAmount -= comboDiscount;
            }
        }
    }

    const subtotalAfterDiscounts = subtotal - totalDiscount;

    // 3. Calculate tax: 18% GST on taxable items only
    const taxAmount = Math.max(0, taxableAmount) * 0.18;

    // 4. Calculate service charge: 2% of subtotal (after discounts, before tax)
    let serviceCharge = subtotalAfterDiscounts * 0.02;

    // 5. Extra Charges or Waivers
    // Waive service charge if total bill (subtotalAfterDiscounts + tax + serviceCharge) > 500?
    // Requirements: "If total bill > ₹500, waive service charge." 
    // Let's assume 'total bill' here means the amount before waiving (subtotalAfterDiscounts + tax + serviceCharge)
    // or simply if subtotalAfterDiscounts + tax > 500. Let's use subtotalAfterDiscounts + tax > 500
    let isServiceChargeWaived = false;
    if ((subtotalAfterDiscounts + taxAmount + serviceCharge) > 500) {
        serviceCharge = 0;
        isServiceChargeWaived = true;
    }

    // Apply late order fee (₹20) if order time is after 6 PM (18:00)
    let lateFee = 0;
    const hours = orderTime.getHours();
    if (hours >= 18) {
        lateFee = 20;
    }

    const grandTotal = subtotalAfterDiscounts + taxAmount + serviceCharge + lateFee;

    return {
        processedItems,
        subtotal,
        totalDiscount,
        comboDiscount,
        subtotalAfterDiscounts,
        taxableAmount,
        taxAmount,
        serviceCharge,
        isServiceChargeWaived,
        lateFee,
        grandTotal
    };
};
