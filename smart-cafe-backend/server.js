require('dotenv').config();
const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const bcrypt = require('bcrypt');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3001; 
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

app.use(cors({ origin: FRONTEND_URL, credentials: true }));
app.use(express.json());

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: FRONTEND_URL } });

io.on('connection', (socket) => {
    socket.on('joinOrderRoom', (orderId) => {
        socket.join(String(orderId)); 
        console.log(`Customer joined room: ${orderId}`);
    });
    
    socket.on('joinAdminDashboard', () => {
        socket.join('adminDashboard');
    });

    socket.on('disconnect', () => {
        console.log(`Disconnected: ${socket.id}`);
    });
});

// --- API Endpoints ---

app.get('/api/menu', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM menu_items WHERE is_available = TRUE');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: "Failed to retrieve menu." });
    }
});

app.post('/api/orders', async (req, res) => {
    const orderItems = req.body;
    const connection = await db.getConnection();
    try {
        await connection.beginTransaction();
        const totalAmount = orderItems.reduce((sum, item) => sum + (item.quantity * item.priceAtOrder), 0) * 1.05;
        const tokenId = Math.floor(Math.random() * 9000) + 1000; 

        const [orderResult] = await connection.query(
            'INSERT INTO orders (token_id, total_amount, status) VALUES (?, ?, ?)', 
            [tokenId, totalAmount.toFixed(2), 'PENDING']
        );
        const orderDbId = orderResult.insertId;

        for (const item of orderItems) {
            await connection.query(
                'INSERT INTO order_details (order_id, menu_item_id, quantity, price_at_order) VALUES (?, ?, ?, ?)',
                [orderDbId, item.menuItemId, item.quantity, item.priceAtOrder]
            );
        }
        await connection.commit();
        
        const [fullOrderRows] = await db.query(
            `SELECT o.token_id AS id, o.status, o.total_amount AS totalAmount, 
             od.quantity, od.price_at_order AS priceAtOrder, 
             mi.name AS itemName
             FROM orders o 
             JOIN order_details od ON o.id = od.order_id
             JOIN menu_items mi ON od.menu_item_id = mi.id
             WHERE o.id = ?`, [orderDbId]
        );

        const responseOrder = {
            id: tokenId,
            status: 'PENDING',
            totalAmount: totalAmount.toFixed(2),
            items: fullOrderRows.map(row => ({
                quantity: row.quantity,
                priceAtOrder: row.priceAtOrder,
                menuItem: { name: row.itemName }
            }))
        };

        io.to('adminDashboard').emit('newOrder', responseOrder);
        res.status(201).json(responseOrder);
    } catch (error) {
        await connection.rollback();
        res.status(500).json({ message: "Order placement failed." });
    } finally {
        connection.release();
    }
});

app.put('/api/orders/:id/status', async (req, res) => {
    const orderId = req.params.id;
    const { status } = req.body; 
    const newStatus = status.toUpperCase();

    try {
        await db.query('UPDATE orders SET status = ? WHERE token_id = ?', [newStatus, orderId]);
        const updatedOrder = { id: parseInt(orderId), status: newStatus }; 
        
        io.to(String(orderId)).emit('orderStatusUpdate', updatedOrder);
        io.to('adminDashboard').emit('orderStatusUpdate', updatedOrder);
        
        res.json(updatedOrder);
    } catch (err) {
        res.status(500).json({ message: "Failed to update status." });
    }
});

app.get('/api/orders/active', async (req, res) => {
    try {
        const query = `
            SELECT o.token_id AS id, o.status, o.total_amount AS totalAmount, 
                   od.quantity, od.price_at_order AS priceAtOrder, 
                   mi.name AS itemName
            FROM orders o
            JOIN order_details od ON o.id = od.order_id
            JOIN menu_items mi ON od.menu_item_id = mi.id
            WHERE o.status IN ('PENDING', 'PREPARING', 'READY')
            ORDER BY o.id DESC`;

        const [rows] = await db.query(query);
        const ordersMap = new Map();

        rows.forEach(row => {
            if (!ordersMap.has(row.id)) {
                ordersMap.set(row.id, {
                    id: row.id,
                    status: row.status,
                    totalAmount: row.totalAmount,
                    items: [] 
                });
            }
            // Structure this exactly as the frontend expects
            ordersMap.get(row.id).items.push({
                quantity: row.quantity,
                priceAtOrder: row.priceAtOrder,
                menuItem: { name: row.itemName } 
            });
        });

        res.json(Array.from(ordersMap.values()));
    } catch (err) {
        console.error("Dashboard Fetch Error:", err);
        res.status(500).json({ message: "Failed to fetch active orders." });
    }
});

server.listen(PORT, () => console.log(`🚀 Server on port ${PORT}`));