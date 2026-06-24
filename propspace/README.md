# PropSpace - Premium Property Listing Marketplace

PropSpace is a real-time full-stack property listing web application built with a modern, glassmorphic dark user interface. It provides user authentication, listing management, advanced property filtering, profile management, and direct image uploads.

---

## 🚀 Key Features

- **JWT Authentication**: Secure user registration and login with bcrypt password hashing.
- **Protected Routes**: Navigation guards that shield dashboard and profile views from unauthenticated visitors.
- **Dynamic Property Feed**: Discover properties in real-time, filtered by city/country, price range, and property type (Apartment, House, Studio).
- **Direct Image Uploads**: Upload images directly from your device, automatically converted to Base64 for instant rendering without needing external URLs.
- **User Dashboard**: Full CRUD (Create, Read, Update, Delete) capability for your property listings.
- **Profile & Security Settings**: Update your username, phone number, and avatar, or change your password securely.
- **Premium Glassmorphic Design**: Clean and responsive visual styling built using vanilla CSS with CSS custom variables, gradients, and micro-animations.

---

## 🛠️ Tech Stack

### Backend
- **Node.js** with **Express.js** (ES Modules)
- **MongoDB** with **Mongoose** Object Modeling
- **JSON Web Tokens (JWT)** for session validation
- **Bcrypt.js** for password encryption
- **Cors** & **Morgan** for cross-origin request handling and logging

### Frontend
- **React (Vite)**
- **React Router DOM v6**
- **Axios** for API requests (configured with Bearer JWT interceptors)
- **Vanilla CSS** with HSL colors and CSS variables

---

## 📂 Project Structure

```
propspace/
├── backend/
│   ├── config/             # Database connection setup
│   ├── controllers/        # Express request handlers (auth, properties)
│   ├── middleware/         # Auth verification middleware
│   ├── models/             # Mongoose schemas (User, Property)
│   ├── routes/             # API routing endpoints
│   ├── server.js           # Server bootstrap and setup
│   └── package.json
├── frontend/
│   ├── public/             # Static public assets
│   ├── src/
│   │   ├── components/     # Modular React components (Navbar, PropertyCard, FilterSidebar, ProtectedRoute)
│   │   ├── context/        # AuthContext for global user session state
│   │   ├── pages/          # Home, Login, Register, Dashboard, Profile
│   │   ├── services/       # Axios API client setup
│   │   ├── App.jsx         # App router and layout
│   │   ├── index.css       # Premium CSS styles and variables
│   │   └── main.jsx
│   └── package.json
└── README.md
```

---

## ⚙️ Prerequisites

Make sure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (v16.x or newer)
- [MongoDB](https://www.mongodb.com/try/download/community) (running locally on `mongodb://127.0.0.1:27017` or configured via MongoDB Atlas)

---

## 💻 Setup and Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd propspace
```

### 2. Configure Backend
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install the backend dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend/` folder and customize it:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/propspace
   JWT_SECRET=super_secret_key_change_me_in_production
   ```
4. Start the backend development server:
   ```bash
   npm run dev
   ```
   *(Note: The server will run on `http://localhost:5000`)*

### 3. Configure Frontend
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd ../frontend
   ```
2. Install the frontend dependencies:
   ```bash
   npm install
   ```
3. Start the frontend Vite server:
   ```bash
   npm run dev
   ```
   *(Note: The client will run on `http://localhost:5173`)*

---

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` — Create a new user account
- `POST /api/auth/login` — Authenticate and retrieve token
- `GET /api/auth/profile` — Fetch active user profile (Protected)
- `PUT /api/auth/profile` — Update active profile fields (Protected)
- `PUT /api/auth/change-password` — Change password (Protected)

### Properties
- `GET /api/properties` — Fetch public property listings (Supports queries: `city`, `type`, `minPrice`, `maxPrice`)
- `POST /api/properties` — Create a new property listing (Protected)
- `GET /api/properties/my-listings` — Fetch user's own listings (Protected)
- `PUT /api/properties/:id` — Update listing details (Protected, Owner check)
- `DELETE /api/properties/:id` — Delete a listing (Protected, Owner check)

---

## 🎨 UI Style Guide

- **Theme Color Palette**: Deep Blue-Black `#0B0F19` backdrop with Indigo `#6366F1` active highlights and Emerald `#10B981` currency/success accents.
- **Card Styling**: Thin translucent border using `rgba(255, 255, 255, 0.08)`, frosted background blur (`16px`), and soft box-shadows.
- **Currency**: Displayed globally in **FCFA** (Central African CFA franc).
- **Responsive Layout**: Adapts smoothly from mobile touchpoints to full-screen desktop grids.
