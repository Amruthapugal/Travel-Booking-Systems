# ✈️ TravelGenie AI - Travel Booking System

TravelGenie AI is a comprehensive MERN stack application designed to revolutionize the travel booking experience. It features an intelligent chatbot for PNR tracking, a seamless user dashboard, and a robust administrative interface for managing travel operations.

## 🚀 Features

### For Users
- **🔍 Smart PNR Tracking**: Real-time ticket status tracking via an AI-integrated chatbot.
- **💬 AI Chatbot**: Interactive support for travel queries, bookings, and ticket management.
- **📅 Ticket Management**: View, track, and manage travel history and upcoming trips.
- **🔐 Secure Authentication**: JWT-based secure login and registration system.
- **📱 Responsive Design**: Fully optimized for mobile and desktop experiences.

### For Admins
- **📊 Overview Dashboard**: Visualized statistics and operational insights.
- **🛠️ Management Tools**: Full control over user accounts and travel data.
- **🔒 Admin Security**: Dedicated secure login for administrative access.

## 🛠️ Tech Stack

### Frontend
- **React.js (Vite)**: Modern, fast UI development.
- **TypeScript**: Type-safe development for better reliability.
- **React Router DOM**: Client-side routing.
- **Axios**: HTTP client for API communication.
- **Lucide React**: Beautiful icons for a premium feel.
- **Vanilla CSS**: Custom, high-performance styling.

### Backend
- **Node.js & Express**: Scalable server-side logic.
- **MongoDB & Mongoose**: Flexible NoSQL database and ODM.
- **JWT (JSON Web Tokens)**: Secure stateless authentication.
- **BcryptJS**: Industry-standard password hashing.
- **Dotenv**: Environment variable management.

## 📦 Project Structure

```text
travel-mern/
├── frontend/             # React (Vite) frontend
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Main application pages
│   │   └── main.jsx      # Entry point
│   └── package.json
├── backend/              # Node.js Express backend
│   ├── models/           # Mongoose schemas
│   ├── routes/           # API endpoints
│   ├── controllers/      # Business logic
│   ├── config/           # Database configuration
│   └── server.js         # Server entry point
└── README.md
```

## ⚙️ Installation & Setup

### 1. Prerequisites
- **Node.js** (v18+ recommended)
- **MongoDB** (Local instance or Atlas URI)

### 2. Backend Configuration
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Create a `.env` file and add:
   ```env
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
   PORT=5000
   ```
3. Run the server:
   ```bash
   node server.js
   ```

### 3. Frontend Configuration
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies (if not already installed):
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## 🤝 Contributing
Contributions are welcome! Feel free to open an issue or submit a pull request.

## 📄 License
This project is licensed under the ISC License.

---
Developed by [Amruthapugal](https://github.com/Amruthapugal)
