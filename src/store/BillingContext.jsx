import React, { createContext, useContext, useState, useEffect } from 'react';

// Initial Mock Data
const initialPantryItems = [
    { id: '1', name: 'Coffee', price: 50, bulkThreshold: 5, bulkDiscountPercent: 10, isTaxable: true },
    { id: '2', name: 'Sandwich', price: 120, bulkThreshold: 3, bulkDiscountPercent: 5, isTaxable: true },
    { id: '3', name: 'Water Bottle', price: 20, bulkThreshold: 10, bulkDiscountPercent: 15, isTaxable: false },
    { id: '4', name: 'Cookies', price: 30, bulkThreshold: 0, bulkDiscountPercent: 0, isTaxable: true },
];

const BillingContext = createContext();

export const useBilling = () => {
    return useContext(BillingContext);
};

export const BillingProvider = ({ children }) => {
    const [pantryItems, setPantryItems] = useState(initialPantryItems);
    const [pastOrders, setPastOrders] = useState([]);

    // Load from local storage initially
    useEffect(() => {
        const savedItems = localStorage.getItem('officePantryItems');
        const savedOrders = localStorage.getItem('officePantryOrders');
        if (savedItems) setPantryItems(JSON.parse(savedItems));
        if (savedOrders) setPastOrders(JSON.parse(savedOrders));
    }, []);

    // Save to local storage on change
    useEffect(() => {
        localStorage.setItem('officePantryItems', JSON.stringify(pantryItems));
    }, [pantryItems]);

    useEffect(() => {
        localStorage.setItem('officePantryOrders', JSON.stringify(pastOrders));
    }, [pastOrders]);


    const addPantryItem = (item) => {
        setPantryItems([...pantryItems, { ...item, id: Date.now().toString() }]);
    };

    const removePantryItem = (id) => {
        setPantryItems(pantryItems.filter(item => item.id !== id));
    };

    const updatePantryItem = (updatedItem) => {
        setPantryItems(pantryItems.map(item => item.id === updatedItem.id ? updatedItem : item));
    };

    const addOrder = (order) => {
        setPastOrders([...pastOrders, { ...order, id: Date.now().toString(), timestamp: new Date().toISOString() }]);
    };

    return (
        <BillingContext.Provider value={{
            pantryItems,
            addPantryItem,
            removePantryItem,
            updatePantryItem,
            pastOrders,
            addOrder
        }}>
            {children}
        </BillingContext.Provider>
    );
};
