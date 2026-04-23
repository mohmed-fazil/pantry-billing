import React, { useState, useMemo } from 'react';
import { useBilling } from '../store/BillingContext';
import { calculateBill } from '../utils/billingCalculator';
import { ShoppingCart, Plus, Minus, FileText, Clock, Trash2, CheckCircle2, Receipt as ReceiptIcon } from 'lucide-react';
import Receipt from '../components/Receipt';

const MakeBill = () => {
    const { pantryItems, addOrder } = useBilling();
    const [cart, setCart] = useState([]);
    const [orderPlaced, setOrderPlaced] = useState(false);
    const [isLateOrder, setIsLateOrder] = useState(false); // For testing manually if after 6 PM
    const [lastOrder, setLastOrder] = useState(null);
    const [showReceipt, setShowReceipt] = useState(false);

    const handleQuantityChange = (itemId, delta) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.itemId === itemId);

            if (!existingItem) {
                if (delta > 0) return [...prevCart, { itemId, quantity: 1 }];
                return prevCart;
            }

            const newQuantity = existingItem.quantity + delta;

            if (newQuantity <= 0) {
                return prevCart.filter(item => item.itemId !== itemId);
            }

            return prevCart.map(item =>
                item.itemId === itemId ? { ...item, quantity: newQuantity } : item
            );
        });
    };

    const currentOrderTime = useMemo(() => {
        const time = new Date();
        if (isLateOrder) time.setHours(19); // Force to 7 PM for testing
        return time;
    }, [isLateOrder]);

    const billDetails = useMemo(() => {
        return calculateBill(cart, pantryItems, currentOrderTime);
    }, [cart, pantryItems, currentOrderTime]);

    const handlePlaceOrder = () => {
        if (cart.length === 0) return;

        const newOrder = {
            items: billDetails.processedItems,
            totals: {
                subtotal: billDetails.subtotal,
                totalDiscount: billDetails.totalDiscount,
                taxAmount: billDetails.taxAmount,
                serviceCharge: billDetails.serviceCharge,
                lateFee: billDetails.lateFee,
                grandTotal: billDetails.grandTotal
            },
            time: currentOrderTime.toISOString()
        };

        addOrder(newOrder);
        setLastOrder({ ...newOrder, id: Date.now().toString() });

        setOrderPlaced(true);
        setCart([]);

        // Reset success message after 3 seconds
        setTimeout(() => {
            setOrderPlaced(false);
        }, 3000);
    };

    return (
        <div className="ios-container">
            <div className="flex justify-between items-end mb-6">
                <h1 className="ios-section-title text-3xl mb-0">Make a Bill</h1>

                {/* Toggle for testing late fee */}
                <button
                    onClick={() => setIsLateOrder(!isLateOrder)}
                    className={`flex items-center space-x-2 text-xs font-semibold px-3 py-1.5 rounded-full transition-colors ${isLateOrder ? 'bg-ios-orange/20 text-ios-orange' : 'bg-ios-gray-600 dark:bg-ios-darkgray-500 text-ios-gray-200'
                        }`}
                    title="Toggle to simulate order after 6 PM"
                >
                    <Clock size={14} />
                    <span>{isLateOrder ? 'Late Order (After 6 PM)' : 'Normal Time'}</span>
                </button>
            </div>

            <div className="flex flex-col lg:flex-row gap-6">

                {/* Left Side: Item Selection */}
                <div className="flex-1 space-y-4">
                    <div className="ios-card p-6">
                        <h2 className="text-xl font-semibold mb-6 flex items-center text-ios-text dark:text-ios-darktext">
                            <ShoppingCart className="mr-2 text-ios-blue" size={20} /> Select Items
                        </h2>

                        {pantryItems.length === 0 ? (
                            <div className="text-center py-8 text-ios-gray-200">
                                <p>No items available. Please configure items in Pantry Config.</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {pantryItems.map(item => {
                                    const cartItem = cart.find(c => c.itemId === item.id);
                                    const quantity = cartItem ? cartItem.quantity : 0;

                                    return (
                                        <div key={item.id} className="border border-ios-gray-500 dark:border-ios-darkgray-500 rounded-xl p-4 flex flex-col justify-between hover:border-ios-blue/50 transition-colors">
                                            <div className="flex justify-between items-start mb-4">
                                                <div>
                                                    <h3 className="font-semibold text-lg">{item.name}</h3>
                                                    <p className="text-ios-blue font-bold">₹{item.price.toFixed(2)}</p>
                                                </div>
                                                {item.bulkThreshold > 0 && (
                                                    <span className="bg-ios-green/10 text-ios-green text-[10px] font-bold px-2 py-1 rounded-full whitespace-nowrap">
                                                        {item.bulkThreshold}+ = {item.bulkDiscountPercent}% off
                                                    </span>
                                                )}
                                            </div>

                                            <div className="flex items-center justify-between mt-auto">
                                                <span className="text-xs text-ios-gray-200">
                                                    {item.isTaxable ? '+GST' : 'No Tax'}
                                                </span>

                                                <div className="flex items-center space-x-3 bg-ios-gray-600 dark:bg-ios-darkgray-500 rounded-lg p-1">
                                                    <button
                                                        onClick={() => handleQuantityChange(item.id, -1)}
                                                        className="w-8 h-8 rounded flex items-center justify-center bg-white dark:bg-ios-darkcard shadow-ios-sm text-ios-text dark:text-ios-darktext hover:text-ios-blue transition-colors disabled:opacity-50"
                                                        disabled={quantity === 0}
                                                    >
                                                        {quantity === 1 ? <Trash2 size={16} className="text-ios-red" /> : <Minus size={16} />}
                                                    </button>

                                                    <span className="font-semibold w-4 text-center select-none">
                                                        {quantity}
                                                    </span>

                                                    <button
                                                        onClick={() => handleQuantityChange(item.id, 1)}
                                                        className="w-8 h-8 rounded flex items-center justify-center bg-white dark:bg-ios-darkcard shadow-ios-sm text-ios-text dark:text-ios-darktext hover:text-ios-blue transition-colors"
                                                    >
                                                        <Plus size={16} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Side: Bill Summary */}
                <div className="lg:w-96">
                    <div className="ios-card p-6 sticky top-6">
                        <h2 className="text-xl font-semibold mb-6 flex items-center text-ios-text dark:text-ios-darktext">
                            <FileText className="mr-2 text-ios-blue" size={20} /> Current Order
                        </h2>

                        {cart.length === 0 ? (
                            <div className="text-center py-12 text-ios-gray-200 border-2 border-dashed border-ios-gray-500 dark:border-ios-darkgray-500 rounded-xl">
                                <ShoppingCart className="mx-auto mb-3 opacity-30" size={32} />
                                <p>Your cart is empty.</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {/* Processed Items List */}
                                <div className="space-y-3 max-h-60 overflow-y-auto pr-2 pb-2">
                                    {billDetails.processedItems.map(item => (
                                        <div key={item.id} className="flex justify-between text-sm">
                                            <div className="flex-1">
                                                <span className="font-semibold">{item.name}</span> x {item.quantity}
                                                {item.discountApplied > 0 && (
                                                    <div className="text-ios-green text-xs font-medium">
                                                        Bulk discount applied (-₹{item.discountApplied.toFixed(2)})
                                                    </div>
                                                )}
                                            </div>
                                            <div className="font-semibold text-right pl-2">
                                                ₹{item.discountedSubtotal.toFixed(2)}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <hr className="border-ios-gray-400 dark:border-ios-darkgray-300" />

                                {/* Subtotals and Discounts */}
                                <div className="space-y-2 text-sm text-ios-gray-200">
                                    <div className="flex justify-between">
                                        <span>Subtotal</span>
                                        <span>₹{billDetails.subtotal.toFixed(2)}</span>
                                    </div>

                                    {billDetails.totalDiscount > 0 && (
                                        <div className="flex justify-between text-ios-green font-medium">
                                            <span>Total Discounts</span>
                                            <span>-₹{billDetails.totalDiscount.toFixed(2)}</span>
                                        </div>
                                    )}

                                    {billDetails.comboDiscount > 0 && (
                                        <div className="flex justify-between text-ios-purple text-xs pt-1">
                                            <span>Combo Applied (Coffee + Sandwich)</span>
                                            <span>Included in above</span>
                                        </div>
                                    )}

                                    <div className="flex justify-between text-ios-text dark:text-ios-darktext font-medium pt-2">
                                        <span>Discounted Subtotal</span>
                                        <span>₹{billDetails.subtotalAfterDiscounts.toFixed(2)}</span>
                                    </div>
                                </div>

                                <hr className="border-ios-gray-400 dark:border-ios-darkgray-300" />

                                {/* Taxes and Fees */}
                                <div className="space-y-2 text-sm text-ios-gray-200">
                                    <div className="flex justify-between">
                                        <span>GST (18% on taxable)</span>
                                        <span>+₹{billDetails.taxAmount.toFixed(2)}</span>
                                    </div>

                                    <div className="flex justify-between">
                                        <span>Service Charge (2%)</span>
                                        <span>
                                            {billDetails.isServiceChargeWaived ? (
                                                <span className="line-through mr-2">₹{(billDetails.subtotalAfterDiscounts * 0.02).toFixed(2)}</span>
                                            ) : (
                                                `+₹${billDetails.serviceCharge.toFixed(2)}`
                                            )}
                                            {billDetails.isServiceChargeWaived && <span className="text-ios-green text-xs">Waived (&gt;₹500)</span>}
                                        </span>
                                    </div>

                                    {billDetails.lateFee > 0 && (
                                        <div className="flex justify-between text-ios-orange">
                                            <span>Late Order Fee (&gt;6 PM)</span>
                                            <span>+₹{billDetails.lateFee.toFixed(2)}</span>
                                        </div>
                                    )}
                                </div>

                                <div className="bg-ios-gray-600 dark:bg-ios-darkgray-500 rounded-xl p-4 mt-6">
                                    <div className="flex justify-between items-center">
                                        <span className="font-bold text-lg">Grand Total</span>
                                        <span className="font-bold text-2xl text-ios-blue">
                                            ₹{billDetails.grandTotal.toFixed(2)}
                                        </span>
                                    </div>
                                </div>

                                <button
                                    onClick={handlePlaceOrder}
                                    className="ios-btn-primary w-full mt-4 text-lg"
                                >
                                    Place Order
                                </button>
                            </div>
                        )}

                        {/* Success Overlay */}
                        {orderPlaced && (
                            <div className="absolute inset-0 bg-white/90 dark:bg-ios-darkcard/90 backdrop-blur-sm flex flex-col items-center justify-center rounded-2xl z-10 transition-all">
                                <CheckCircle2 size={64} className="text-ios-green mb-4" />
                                <h3 className="text-2xl font-bold text-ios-text dark:text-ios-darktext">Order Placed!</h3>
                                <p className="text-ios-gray-200 mt-2">Bill generated successfully.</p>
                            </div>
                        )}
                    </div>
                </div>

            </div>

            {/* Receipt Modal */}
            {showReceipt && lastOrder && (
                <Receipt order={lastOrder} onClose={() => setShowReceipt(false)} />
            )}

            {/* Floating Receipt Button if last order exists */}
            {lastOrder && !orderPlaced && (
                <button
                    onClick={() => setShowReceipt(true)}
                    className="fixed bottom-8 right-8 w-14 h-14 bg-ios-blue text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform z-40"
                    title="View Last Receipt"
                >
                    <ReceiptIcon size={24} />
                </button>
            )}
        </div>
    );
};

export default MakeBill;
