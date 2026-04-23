import React, { useState, useMemo } from 'react';
import { useBilling } from '../store/BillingContext';
import { BarChart3, TrendingUp, Package, CalendarDays, Search, Receipt as ReceiptIcon } from 'lucide-react';
import Receipt from '../components/Receipt';

const SummaryReports = () => {
    const { pastOrders } = useBilling();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedOrder, setSelectedOrder] = useState(null);

    const filteredOrders = useMemo(() => {
        let orders = [...pastOrders].reverse();
        if (!searchTerm) return orders;
        
        const term = searchTerm.toLowerCase();
        return orders.filter(order => 
            order.id.toLowerCase().includes(term) || 
            order.items.some(item => item.name.toLowerCase().includes(term))
        );
    }, [pastOrders, searchTerm]);

    const stats = useMemo(() => {
        let totalSales = 0;
        const itemCounts = {};

        pastOrders.forEach(order => {
            totalSales += order.totals.grandTotal;

            order.items.forEach(item => {
                itemCounts[item.name] = (itemCounts[item.name] || 0) + item.quantity;
            });
        });

        let popularItem = 'N/A';
        let maxCount = 0;

        Object.entries(itemCounts).forEach(([name, count]) => {
            if (count > maxCount) {
                maxCount = count;
                popularItem = name;
            }
        });

        return {
            totalSales,
            totalOrders: pastOrders.length,
            popularItem: maxCount > 0 ? `${popularItem} (${maxCount})` : 'N/A'
        };
    }, [pastOrders]);

    return (
        <div className="ios-container">
            <h1 className="ios-section-title text-3xl mb-6 flex items-center">
                <BarChart3 className="mr-3 text-ios-blue" size={28} />
                Summary & Reports
            </h1>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="ios-card p-6 border-l-4 border-ios-green flex items-start justify-between">
                    <div>
                        <h3 className="text-ios-gray-200 text-sm font-semibold mb-1 uppercase tracking-wider">Total Sales</h3>
                        <p className="text-3xl font-bold text-ios-text dark:text-ios-darktext">₹{stats.totalSales.toFixed(2)}</p>
                    </div>
                    <div className="p-3 bg-ios-green/10 rounded-xl text-ios-green">
                        <TrendingUp size={24} />
                    </div>
                </div>

                <div className="ios-card p-6 border-l-4 border-ios-blue flex items-start justify-between">
                    <div>
                        <h3 className="text-ios-gray-200 text-sm font-semibold mb-1 uppercase tracking-wider">Total Orders</h3>
                        <p className="text-3xl font-bold text-ios-text dark:text-ios-darktext">{stats.totalOrders}</p>
                    </div>
                    <div className="p-3 bg-ios-blue/10 rounded-xl text-ios-blue">
                        <CalendarDays size={24} />
                    </div>
                </div>

                <div className="ios-card p-6 border-l-4 border-ios-purple flex items-start justify-between">
                    <div>
                        <h3 className="text-ios-gray-200 text-sm font-semibold mb-1 uppercase tracking-wider">Most Popular Item</h3>
                        <p className="text-xl font-bold text-ios-text dark:text-ios-darktext mt-2 truncate w-full">{stats.popularItem}</p>
                    </div>
                    <div className="p-3 bg-ios-purple/10 rounded-xl text-ios-purple">
                        <Package size={24} />
                    </div>
                </div>
            </div>

            {/* Orders Table */}
            <div className="ios-card">
                <div className="p-6 border-b border-ios-gray-600 dark:border-ios-darkgray-500 bg-ios-card dark:bg-ios-darkcard flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <h2 className="text-xl font-semibold text-ios-text dark:text-ios-darktext">Recent Orders</h2>
                    
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search size={16} className="text-ios-gray-200" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search by ID or Item..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="ios-input pl-10 py-2 text-sm w-full md:w-64"
                        />
                    </div>
                </div>
                <div className="overflow-x-auto">
                    {filteredOrders.length === 0 ? (
                        <div className="p-12 text-center text-ios-gray-200">
                            <CalendarDays className="mx-auto mb-4 opacity-30" size={48} />
                            <p className="text-lg">No orders found.</p>
                            <p className="text-sm mt-1">Try adjusting your search or placing an order.</p>
                        </div>
                    ) : (
                        <table className="ios-table min-w-[800px]">
                            <thead>
                                <tr>
                                    <th>Order ID</th>
                                    <th>Date & Time</th>
                                    <th>Items Summary</th>
                                    <th>Subtotal</th>
                                    <th>Discounts</th>
                                    <th>Taxes & Fees</th>
                                    <th className="text-right">Grand Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredOrders.map(order => {
                                    const date = new Date(order.time || order.timestamp);
                                    const formattedDate = date.toLocaleDateString();
                                    const formattedTime = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

                                    return (
                                        <tr key={order.id} className="hover:bg-ios-gray-600/50 dark:hover:bg-ios-darkgray-400/50 transition-colors group">
                                            <td className="text-xs font-mono text-ios-gray-200">#{order.id.slice(-6)}</td>
                                            <td>
                                                <div className="font-semibold">{formattedDate}</div>
                                                <div className="text-xs text-ios-gray-200">{formattedTime}</div>
                                            </td>
                                            <td>
                                                <div className="flex flex-wrap gap-1">
                                                    {order.items.slice(0, 3).map((item, idx) => (
                                                        <span key={idx} className="bg-ios-gray-600 dark:bg-ios-darkgray-500 text-xs px-2 py-1 rounded-md">
                                                            {item.quantity}x {item.name}
                                                        </span>
                                                    ))}
                                                    {order.items.length > 3 && (
                                                        <span className="bg-ios-gray-600 dark:bg-ios-darkgray-500 text-xs px-2 py-1 rounded-md">
                                                            +{order.items.length - 3} more
                                                        </span>
                                                    )}
                                                </div>
                                            </td>
                                            <td>₹{order.totals.subtotal.toFixed(2)}</td>
                                            <td className="text-ios-green">
                                                {order.totals.totalDiscount > 0 ? `-₹${order.totals.totalDiscount.toFixed(2)}` : '-'}
                                            </td>
                                            <td className="text-ios-gray-200 text-[10px]">
                                                GST: ₹{order.totals.taxAmount.toFixed(2)}<br />
                                                Svc: ₹{order.totals.serviceCharge.toFixed(2)}
                                                {order.totals.lateFee > 0 && <><br /><span className="text-ios-orange">Late: ₹{order.totals.lateFee.toFixed(2)}</span></>}
                                            </td>
                                            <td className="text-right">
                                                <div className="flex items-center justify-end space-x-3">
                                                    <div className="text-right">
                                                        <div className="font-bold text-ios-blue text-base">₹{order.totals.grandTotal.toFixed(2)}</div>
                                                    </div>
                                                    <button 
                                                        onClick={() => setSelectedOrder(order)}
                                                        className="p-2 bg-ios-blue/10 text-ios-blue rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                                        title="View Receipt"
                                                    >
                                                        <ReceiptIcon size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>

            {/* Receipt Modal */}
            {selectedOrder && (
                <Receipt order={selectedOrder} onClose={() => setSelectedOrder(null)} />
            )}
        </div>
    );
};

export default SummaryReports;
