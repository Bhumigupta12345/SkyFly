# ✈️ AeroSync: Flight Booking & Inventory Management

![AeroSync Dashboard Mockup](https://via.placeholder.com/1200x600/1e1e24/6366f1?text=AeroSync+-+Flight+Booking+System)

A modern, high-performance **Flight Booking and Inventory Management System** designed with a beautiful Glassmorphism aesthetic. AeroSync provides a seamless experience for users to book flights and a powerful real-time dashboard for administrators to manage flight inventories.

## ✨ Features

### 👨‍💻 For Users
- **Real-Time Flight Search:** Lightning-fast search capabilities to find flights by origin and destination.
- **Seamless Booking Flow:** Animated and intuitive mock payment processing interface.
- **Personal Dashboard:** Users can track their upcoming and past trips via email lookup.
- **Status Tracking:** View live flight statuses (`ON_TIME`, `DELAYED`, `CANCELLED`).

### 🛡️ For Administrators
- **Inventory Management:** Update available seats and ticket pricing dynamically.
- **Flight Status Control:** Instantly update the status of any flight. Changes are reflected across the application instantly.

### 🎨 Design & UX
- **Glassmorphism UI:** Built completely from scratch using Vanilla CSS to demonstrate deep foundational styling expertise.
- **Framer Motion:** Buttery-smooth page transitions and staggered entry animations for an app-like feel.

---

## 🛠️ Tech Stack

### Frontend
- **React.js** (initialized via Vite)
- **Vanilla CSS3** (Custom design system, CSS Variables)
- **Framer Motion** (Animations)
- **Lucide React** (Iconography)

### Backend
- **Java 21+**
- **Spring Boot 3.x**
- **Spring Data JPA**
- **H2 Database** (In-memory, zero-config for easy testing)
- **OpenAPI 3.0 / Swagger UI** (Interactive API Documentation)

---

## 🚀 Getting Started

To run this project locally, you will need **Node.js** and **Java (JDK 17+)** installed on your machine.

### 1. Start the Java Backend
Navigate to the `backend` directory and start the Spring Boot application:

```bash
cd backend
./mvnw spring-boot:run
```
*The backend will run on `http://localhost:8080`. The H2 database is automatically seeded with mock flight data.*

### 2. Start the React Frontend
Open a new terminal, navigate to the `frontend` directory, install dependencies, and start the Vite dev server:

```bash
cd frontend
npm install
npm run dev
```
*The frontend will run on `http://localhost:5173`.*

---

## 📖 API Documentation (Swagger UI)

AeroSync includes fully interactive REST API documentation generated via Swagger. 

Once the backend is running, navigate to:  
👉 **[http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html)**

You can view all available endpoints (`/api/flights`, `/api/bookings`) and execute API calls directly from your browser.

---

## 🧪 Testing the Application

1. **User Flow:** Open `localhost:5173`, search for a flight (e.g., New York to London), and complete the mock checkout process.
2. **Admin Flow:** Click "Sign In" and use the email `admin@aerosync.com`. An "Admin" tab will appear in the navigation bar allowing you to manage the flight inventory.

---

## 👨‍💻 Author
Built with ❤️ to demonstrate full-stack engineering proficiency.
