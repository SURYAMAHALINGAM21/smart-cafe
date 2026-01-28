# ☕ Smart Café - Real-Time Order Management System

Smart Café is a full-stack web application designed to streamline the ordering process for café owners and customers. It features a digital menu, a persistent shopping cart, and a live Admin Dashboard that updates instantly when orders are placed or status changes.

---

## 🚀 Features

### **For Customers**
* **Digital Menu**: Browse categories of coffee, tea, and snacks.
* **Smart Cart**: Add/remove items with real-time price and tax calculations.
* **Token System**: Securely place orders and receive a unique **4-digit Token ID** for pickup.
* **Live Tracking**: Watch your order status change from "Pending" to "Ready" in real-time.

### **For Admins (Kitchen Display)**
* **Live Order Queue**: Real-time dashboard that populates new orders without page refreshes using **Socket.io**.
* **Status Management**: Update orders through a full lifecycle: `PENDING` ➔ `PREPARING` ➔ `READY`.
* **Automatic Cleanup**: Completed or cancelled orders are automatically filtered out of the active view.
* **Data Integrity**: Detailed item breakdowns (names, quantities, prices) for every order.

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React.js, Tailwind CSS, Context API |
| **Backend** | Node.js, Express.js |
| **Database** | MySQL |
| **Real-Time** | Socket.io |
| **Authentication** | JWT & Bcrypt |

---

## 📐 Database Schema

The system uses a relational MySQL database to ensure data consistency:

* **`menu_items`**: Stores item details, prices, and availability.
* **`orders`**: Stores the high-level order info (Token ID, Total, Status).
* **`order_details`**: A junction table linking orders to menu items with quantities.



---

## 🔧 Installation & Setup

### 1. Clone the repository
```bash
git clone [https://github.com/YOUR_USERNAME/smart-cafe.git](https://github.com/YOUR_USERNAME/smart-cafe.git)
cd smart-cafe