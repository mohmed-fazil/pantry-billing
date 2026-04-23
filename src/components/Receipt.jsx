import React from 'react';
import { Printer, X } from 'lucide-react';

const Receipt = ({ order, onClose }) => {
    const handlePrint = () => {
        window.print();
    };

    if (!order) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm print:p-0 print:bg-white print:static">
            <div className="bg-white dark:bg-ios-darkcard w-full max-w-md rounded-2xl shadow-2xl overflow-hidden print:shadow-none print:rounded-none">
                {/* Header - Hidden in print */}
                <div className="flex justify-between items-center p-4 border-b border-ios-gray-400 dark:border-ios-darkgray-300 print:hidden">
                    <h3 className="font-bold text-lg">Order Receipt</h3>
                    <div className="flex space-x-2">
                        <button onClick={handlePrint} className="p-2 text-ios-blue hover:bg-ios-blue/10 rounded-full transition-colors">
                            <Printer size={20} />
                        </button>
                        <button onClick={onClose} className="p-2 text-ios-gray-200 hover:bg-ios-gray-600/20 rounded-full transition-colors">
                            <X size={20} />
                        </button>
                    </div>
                </div>

                {/* Receipt Content */}
                <div className="p-8 font-mono text-sm text-black dark:text-ios-darktext bg-white print:p-4">
                    <div className="text-center mb-6">
                        <h2 className="text-xl font-bold uppercase tracking-widest mb-1">Office Pantry</h2>
                        <p className="text-xs text-gray-500">Official Billing Receipt</p>
                        <div className="mt-4 border-y border-dashed border-gray-300 py-2 flex justify-between text-[10px]">
                            <span>ID: {order.id.slice(-8)}</span>
                            <span>{new Date(order.timestamp || order.time).toLocaleString()}</span>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="border-b border-gray-200 pb-2">
                            <div className="flex justify-between font-bold mb-2">
                                <span>ITEM</span>
                                <span>TOTAL</span>
                            </div>
                            {order.items.map((item, idx) => (
                                <div key={idx} className="mb-2">
                                    <div className="flex justify-between">
                                        <span>{item.name} x{item.quantity}</span>
                                        <span>₹{item.discountedSubtotal.toFixed(2)}</span>
                                    </div>
                                    {item.discountApplied > 0 && (
                                        <div className="text-[10px] text-gray-500 italic">
                                            - Bulk discount applied
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        <div className="space-y-1 text-right">
                            <div className="flex justify-between">
                                <span>Subtotal:</span>
                                <span>₹{order.totals.subtotal.toFixed(2)}</span>
                            </div>
                            {order.totals.totalDiscount > 0 && (
                                <div className="flex justify-between text-green-600">
                                    <span>Discount:</span>
                                    <span>-₹{order.totals.totalDiscount.toFixed(2)}</span>
                                </div>
                            )}
                            <div className="flex justify-between">
                                <span>GST (18%):</span>
                                <span>+₹{order.totals.taxAmount.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Service Charge:</span>
                                <span>+₹{order.totals.serviceCharge.toFixed(2)}</span>
                            </div>
                            {order.totals.lateFee > 0 && (
                                <div className="flex justify-between text-orange-600">
                                    <span>Late Fee:</span>
                                    <span>+₹{order.totals.lateFee.toFixed(2)}</span>
                                </div>
                            )}
                        </div>

                        <div className="border-t-2 border-black pt-3 flex justify-between items-center">
                            <span className="text-lg font-bold">TOTAL:</span>
                            <span className="text-2xl font-black">₹{order.totals.grandTotal.toFixed(2)}</span>
                        </div>
                    </div>

                    <div className="mt-8 text-center text-[10px] text-gray-500">
                        <p>Thank you for your order!</p>
                        <p className="mt-1">*** END OF RECEIPT ***</p>
                    </div>
                </div>

                {/* Footer Action - Hidden in print */}
                <div className="p-4 bg-ios-gray-600 dark:bg-ios-darkgray-500 print:hidden">
                    <button 
                        onClick={onClose}
                        className="w-full ios-btn-primary py-3"
                    >
                        Done
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Receipt;
