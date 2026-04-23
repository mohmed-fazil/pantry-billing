import React, { useState } from 'react';
import { useBilling } from '../store/BillingContext';
import { Plus, Trash2, Tag, Percent, ArrowDownUp, Edit2, X } from 'lucide-react';

const PantryConfig = () => {
    const { pantryItems, addPantryItem, removePantryItem, updatePantryItem } = useBilling();
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        bulkThreshold: '',
        bulkDiscountPercent: '',
        isTaxable: true
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name || !formData.price) return;

        const itemData = {
            name: formData.name,
            price: parseFloat(formData.price),
            bulkThreshold: parseInt(formData.bulkThreshold) || 0,
            bulkDiscountPercent: parseFloat(formData.bulkDiscountPercent) || 0,
            isTaxable: formData.isTaxable
        };

        if (editingId) {
            updatePantryItem({ ...itemData, id: editingId });
            setEditingId(null);
        } else {
            addPantryItem(itemData);
        }

        setFormData({
            name: '', price: '', bulkThreshold: '', bulkDiscountPercent: '', isTaxable: true
        });
    };

    const handleEdit = (item) => {
        setEditingId(item.id);
        setFormData({
            name: item.name,
            price: item.price.toString(),
            bulkThreshold: item.bulkThreshold.toString(),
            bulkDiscountPercent: item.bulkDiscountPercent.toString(),
            isTaxable: item.isTaxable
        });
    };

    const cancelEdit = () => {
        setEditingId(null);
        setFormData({
            name: '', price: '', bulkThreshold: '', bulkDiscountPercent: '', isTaxable: true
        });
    };

    return (
        <div className="ios-container">
            <h1 className="ios-section-title text-3xl mb-6">Pantry Configuration</h1>
            <div className="flex flex-col lg:flex-row gap-6">

                {/* Left Side: Add Item Form */}
                <div className="lg:w-1/3">
                    <div className={`ios-card p-6 sticky top-6 ${editingId ? 'ring-2 ring-ios-blue ring-offset-4 dark:ring-offset-ios-darkcard' : ''}`}>
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-semibold flex items-center text-ios-text dark:text-ios-darktext">
                                {editingId ? (
                                    <>
                                        <Edit2 className="mr-2 text-ios-blue" size={20} /> Edit Item
                                    </>
                                ) : (
                                    <>
                                        <Plus className="mr-2 text-ios-blue" size={20} /> Add New Item
                                    </>
                                )}
                            </h2>
                            {editingId && (
                                <button onClick={cancelEdit} className="text-ios-gray-200 hover:text-ios-red transition-colors">
                                    <X size={20} />
                                </button>
                            )}
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-ios-gray-200 mb-1">Item Name</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Tag size={16} className="text-ios-gray-200" />
                                    </div>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="ios-input pl-10"
                                        placeholder="e.g. Coffee"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-ios-gray-200 mb-1">Price (₹)</label>
                                <input
                                    type="number"
                                    name="price"
                                    value={formData.price}
                                    onChange={handleChange}
                                    className="ios-input"
                                    placeholder="50"
                                    min="0"
                                    step="0.01"
                                    required   
                                />
                            </div>

                            <div className="flex space-x-4">
                                <div className="flex-1">
                                    <label className="block text-sm font-medium text-ios-gray-200 mb-1 text-xs whitespace-nowrap">Bulk Qty Threshold</label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <ArrowDownUp size={14} className="text-ios-gray-200" />
                                        </div>
                                        <input
                                            type="number"
                                            name="bulkThreshold"
                                            value={formData.bulkThreshold}
                                            onChange={handleChange}
                                            className="ios-input pl-9"
                                            placeholder="e.g. 5"
                                            min="0"
                                        />
                                    </div>
                                </div>
                                <div className="flex-1">
                                    <label className="block text-sm font-medium text-ios-gray-200 mb-1 text-xs whitespace-nowrap">Discount %</label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <Percent size={14} className="text-ios-gray-200" />
                                        </div>
                                        <input
                                            type="number"
                                            name="bulkDiscountPercent"
                                            value={formData.bulkDiscountPercent}
                                            onChange={handleChange}
                                            className="ios-input pl-9"
                                            placeholder="10"
                                            min="0"
                                            max="100"
                                            step="0.1"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center pt-2">
                                <input
                                    type="checkbox"
                                    id="isTaxable"
                                    name="isTaxable"
                                    checked={formData.isTaxable}
                                    onChange={handleChange}
                                    className="w-5 h-5 text-ios-blue rounded border-ios-gray-300 focus:ring-ios-blue dark:border-ios-darkgray-300 dark:bg-ios-darkgray-500"
                                />
                                <label htmlFor="isTaxable" className="ml-3 text-sm font-medium text-ios-text dark:text-ios-darktext">
                                    Taxable Item (18% GST applies)
                                </label>
                            </div>

                            <button type="submit" className={`w-full mt-6 ${editingId ? 'ios-btn-blue' : 'ios-btn-primary'}`}>
                                {editingId ? 'Update Item' : 'Save Item'}
                            </button>
                            {editingId && (
                                <button type="button" onClick={cancelEdit} className="w-full mt-2 text-sm text-ios-gray-200 hover:text-ios-text transition-colors">
                                    Cancel Editing
                                </button>
                            )}
                        </form>
                    </div>
                </div>

                {/* Right Side: Item List */}
                <div className="flex-1">
                    <div className="ios-table-container">
                        <div className="p-6 border-b border-ios-gray-600 dark:border-ios-darkgray-500 flex justify-between items-center bg-ios-card dark:bg-ios-darkcard">
                            <h2 className="text-xl font-semibold text-ios-text dark:text-ios-darktext">Configured Items</h2>
                            <span className="bg-ios-blue/10 text-ios-blue px-3 py-1 rounded-full text-xs font-semibold">
                                {pantryItems.length} items
                            </span>
                        </div>

                        <div className="overflow-x-auto">
                            {pantryItems.length === 0 ? (
                                <div className="p-8 text-center text-ios-gray-200">
                                    <Tag className="mx-auto mb-3 opacity-50" size={32} />
                                    <p>No items configured yet. Add one from the left panel.</p>
                                </div>
                            ) : (
                                <table className="ios-table">
                                    <thead>
                                        <tr>
                                            <th>Name</th>
                                            <th>Price</th>
                                            <th>Bulk Rules</th>
                                            <th>Taxable</th>
                                            <th className="text-right">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {pantryItems.map((item) => (
                                            <tr key={item.id} className="hover:bg-ios-gray-600/50 dark:hover:bg-ios-darkgray-400/50 transition-colors">
                                                <td>
                                                    <div className="font-semibold">{item.name}</div>
                                                </td>
                                                <td>₹{item.price.toFixed(2)}</td>
                                                <td>
                                                    {item.bulkThreshold > 0 ? (
                                                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-ios-green/10 text-ios-green">
                                                            {item.bulkThreshold}+ Qty {'>'} {item.bulkDiscountPercent}% Off
                                                        </span>
                                                    ) : (
                                                        <span className="text-ios-gray-200 text-xs">None</span>
                                                    )}
                                                </td>
                                                <td>
                                                    {item.isTaxable ? (
                                                        <span className="text-ios-text dark:text-ios-darktext">Yes</span>
                                                    ) : (
                                                        <span className="text-ios-gray-200">No</span>
                                                    )}
                                                </td>
                                                <td className="text-right">
                                                    <div className="flex justify-end space-x-1">
                                                        <button
                                                            onClick={() => handleEdit(item)}
                                                            className="p-2 text-ios-blue hover:bg-ios-blue/10 rounded-lg transition-colors"
                                                            title="Edit Item"
                                                        >
                                                            <Edit2 size={18} />
                                                        </button>
                                                        <button
                                                            onClick={() => removePantryItem(item.id)}
                                                            className="p-2 text-ios-red hover:bg-ios-red/10 rounded-lg transition-colors"
                                                            title="Delete Item"
                                                        >
                                                            <Trash2 size={18} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default PantryConfig;
