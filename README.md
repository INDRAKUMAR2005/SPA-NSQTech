# MPloyChek - Digital Background Verification SPA

A modern Single Page Application built with **Angular (Frontend)**, **Node.js/Express (Backend)**, and **MongoDB (Database)**. This project was developed as part of the software intern code challenge for **NSQTech Private Limited**.

## 🚀 Features
- **Modern UI/UX**: Premium design using Bootstrap 5 with glassmorphism effects and responsive layouts.
- **Role-Based Access Control**: Separate views and permissions for **Admin** and **General Users**.
- **Admin Panel**: Full CRUD (Create, Read, Update, Delete) capability for user management.
- **Persistence**: Integrated with MongoDB Atlas for real-time data storage.
- **Async Simulation**: Demonstrated asynchronous processing with a configurable API delay parameter.

---

## 🔑 Login Credentials

| Role | Username | Password |
| :--- | :--- | :--- |
| **Admin** | `admin` | `password` |
| **General User** | `user` | `password` |

---

## 🛠️ Tech Stack
- **Frontend**: Angular 16, TypeScript, SCSS, Bootstrap 5.
- **Backend**: Node.js, Express, TypeScript.
- **Database**: MongoDB Atlas (Mongoose ODM).

---

## 📥 Local Setup Instructions

### Prerequisites
- Node.js (v16+)
- npm

### 1. Clone the repository
```bash
git clone https://github.com/INDRAKUMAR2005/SPA-NSQTech.git
cd SPA-NSQTech
```

### 2. Run the Backend Server
```bash
cd server
npm install
npm start
```
*The server will run at [http://localhost:3000](http://localhost:3000). It is pre-configured to connect to a cloud MongoDB instance.*

### 3. Run the Frontend Client
Open a new terminal window:
```bash
cd client
npm install
npm start
```
*The application will be available at [http://localhost:4200](http://localhost:4200).*

---

## 📂 Project Structure
- `/client`: Angular application source code.
- `/server`: Node.js/Express API with MongoDB connection and schemas.

---

**Developed by**: Indra Kumar  
**Date**: Feb 2026
