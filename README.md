# 🔐 CipherSQLStudio

**CipherSQLStudio** is a modern, interactive SQL learning platform designed to help students master database queries through hands-on practice. It features a real-time code editor, live query execution against a PostgreSQL database, and intelligent, context-aware hints powered by Google's Gemini AI.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/frontend-React-61DAFB.svg)
![Node](https://img.shields.io/badge/backend-Node.js-339933.svg)
![PostgreSQL](https://img.shields.io/badge/database-PostgreSQL-336791.svg)

## ✨ Features

- **Real Query Execution**: Queries are executed safely against a live PostgreSQL database, not a simulation.
- **Intelligent Hints**: Integrated with **Google Gemini 1.5 Flash** to provide specific, non-spoiling hints based on the user's actual query context.
- **LeetCode-Style Validation**: Automaticaly validates query results against expected outputs and provides immediate "Accepted" or "Wrong Answer" feedback.
- **Modern UI/UX**: Features a premium "Slate" dark theme with glassmorphism effects, smooth animations, and the Monaco Editor (VS Code core) for a professional coding experience.
- **Dual-Database Architecture**: Uses **MongoDB** for flexible assignment metadata storage and **PostgreSQL** for the actual SQL execution engine.

## 🛠️ Technology Stack

### Frontend
- **React.js (Vite)**: For a fast, responsive, and component-based user interface.
- **Monaco Editor**: Provides a professional-grade code editing experience with syntax highlighting.
- **SCSS Modules**: Custom styling with a sophisticated dark color palette and glassmorphism design system.
- **Axios**: For robust HTTP requests to the backend API.

### Backend
- **Node.js & Express**: A lightweight, scalable REST API handling code execution and AI integration.
- **PostgreSQL**: The core query engine. We chose Postgres for its reliability and feature-rich SQL compliance to give students real-world experience.
- **MongoDB**: Used to store assignment definitions (titles, verifying logic, hint context). We chose NoSQL here to allow flexible assignment schemas (e.g., dynamic table definitions).
- **Google Gemini API**: Powers the "Get Hint" feature. We prioritized `gemini-1.5-flash` for its speed and cost-efficiency.

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- PostgreSQL (running locally)
- MongoDB (running locally)

### Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/anuraag004/ciphersql_studio.git
    cd ciphersql_studio
    ```

2.  **Install Backend Dependencies**
    ```bash
    cd backend
    npm install
    ```

3.  **Install Frontend Dependencies**
    ```bash
    cd ../frontend
    npm install
    ```

### Environment Configuration

Create a `.env` file in the `backend/` directory:

```env
# Server Configuration
PORT=5001

# Database Connections
DATABASE_URL=postgresql://your_user:your_password@localhost:5432/ciphersql
MONGO_URI=mongodb://localhost:27017/ciphersql

# AI Configuration (Optional but recommended)
GEMINI_API_KEY=your_google_gemini_api_key
```

### Running the Application

1.  **Start Backend Server**
    ```bash
    cd backend
    npm run dev
    ```
    *Server will start on http://localhost:5001*

2.  **Start Frontend Client** (in a new terminal)
    ```bash
    cd frontend
    npm run dev
    ```
    *Client will start on http://localhost:5173*

## 🧪 Testing Coverage

The project includes built-in verification mechanisms:
- **Assignment Validation**: The backend automatically validates `expectedOutput` against the user's query results.
- **Fallback Logic**: If the AI service is unavailable, the system safely degrades to simulated, keyword-based hints to ensure continuous learning.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
