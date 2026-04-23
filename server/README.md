# Pantry Billing Server

This is the backend server for the Pantry Billing system.

## Tech Stack
- Node.js
- Express
- MongoDB (Mongoose)

## Setup
1. Navigate to the `server` directory: `cd server`
2. Install dependencies: `npm install`
3. Ensure MongoDB is running locally at `mongodb://localhost:27017/pantry_billing` (or update `.env`)
4. Start the server: `npm run dev`

## API Endpoints
- `GET /api/items` - Get all pantry items
- `POST /api/items` - Add a new item
- `PUT /api/items/:id` - Update an item
- `DELETE /api/items/:id` - Remove an item
- `GET /api/orders` - Get order history
- `POST /api/orders` - Record a new order
