# Expense Tracker

A modern Expense Tracker application built with **Node.js, Express.js, MongoDB, Mongoose, and EJS**. This project allows users to manage expenses, track spending patterns, filter and search expenses, and view financial insights through an interactive dashboard.

## Features

### Expense Management

* Create new expenses
* View all expenses
* View expense details by ID
* Update existing expenses
* Delete expenses

### Search & Filtering

* Search expenses by title
* Filter expenses by category
* Filter expenses by user
* Paginated expense listing

### Analytics & Insights

* Total spending
* Average expense
* Highest expense
* Minimum expense
* Category-wise spending summary
* Recent expenses

### Dashboard

* Total Expenses
* Total Spending
* Highest Expense
* Average Expense
* Responsive and modern UI

---

## Tech Stack

### Backend

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose

### Frontend

* EJS
* HTML5
* CSS3

### Tools

* Git & GitHub
* Nodemon
* Vercel

---

## Project Structure

```txt
expenseTracker/
│
├── models/
│   ├── expense.js
│   └── userModel.js
│
├── routes/
│   ├── expenses.js
│   └── users.js
│
├── views/
│   ├── dashboard.ejs
│   ├── expenses.ejs
│   └── addExpense.ejs
│
├── public/
│   └── style.css
│
├── db.js
├── index.js
├── vercel.json
├── package.json
└── .env
```

---

## Installation

### Clone the Repository

```bash
git clone https://github.com/kripam11/expense-tracker.git
cd expense-tracker
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file in the root directory:

```env
MONGODB_URL=your_mongodb_connection_string
```

### Run the Application

```bash
npm start
```

or

```bash
nodemon index.js
```

Application runs at:

```bash
http://localhost:3000
```

---

## API Endpoints

### Expense Routes

| Method | Endpoint                               | Description              |
| ------ | -------------------------------------- | ------------------------ |
| POST   | `/method2/expenses`                    | Create Expense           |
| GET    | `/method2/expenses`                    | Get All Expenses         |
| GET    | `/method2/expenses/:id`                | Get Expense By ID        |
| PUT    | `/method2/expenses/:id`                | Update Expense           |
| DELETE | `/method2/expenses/:id`                | Delete Expense           |
| GET    | `/method2/expenses/user/:userId`       | Get Expenses By User     |
| GET    | `/method2/expenses/category/:category` | Get Expenses By Category |
| GET    | `/method2/expenses/search?title=value` | Search Expenses          |
| GET    | `/method2/expenses/total`              | Total Spending           |
| GET    | `/method2/expenses/summary`            | Category Summary         |
| GET    | `/method2/expenses/highest`            | Highest Expense          |
| GET    | `/method2/expenses/minimum`            | Minimum Expense          |
| GET    | `/method2/expenses/average`            | Average Expense          |
| GET    | `/method2/expenses/recent`             | Recent Expenses          |

---

## Dashboard Features

The dashboard provides a quick overview of spending activity:

* Total Expenses Count
* Total Spending Amount
* Highest Recorded Expense
* Average Expense Value

The application automatically updates these metrics based on data stored in MongoDB.

---

## Key Concepts Implemented

### MongoDB & Mongoose

* Schema Design
* CRUD Operations
* Query Parameters
* Route Parameters
* Filtering
* Pagination
* Regex Search
* Aggregation Pipeline

### Express.js

* Routing
* Middleware
* Request Handling
* Response Handling
* MVC-inspired Structure

### Frontend

* EJS Templating
* Dynamic Rendering
* Responsive Design
* Modern Dashboard Interface

---

## Future Enhancements

* JWT Authentication
* User Registration & Login
* Protected Routes
* User-specific Expense Dashboard
* Expense Charts & Analytics
* Monthly Spending Reports
* Category Management
* Export Expenses to CSV/PDF

---

## Deployment

This application is deployment-ready and can be hosted on:

* Vercel
* Render
* Railway

Environment variables must be configured before deployment.

---

## Developer

**Kripa**
Backend Developer

Built to strengthen backend development skills through practical implementation of Express.js, MongoDB, Mongoose, Aggregation Pipelines, Search, Filtering, Pagination, and EJS templating.

GitHub: https://github.com/kripam11

---

⭐ If you found this project helpful, consider giving it a star on GitHub.
