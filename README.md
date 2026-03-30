# 📝 MERN Notes App (Dashboard)

## 🚀 Overview

This is a full stack Notes Application built using the MERN stack (MongoDB, Express, React, Node.js). The application allows users to securely create, store, and manage notes through a simple dashboard interface.

---

## ✨ Features

* 🔐 User Authentication (Token-based)
* ➕ Add Notes (Title & Content)
* 📄 View All Notes
* 🔄 Real-time Data Fetching
* 🔒 Secure API Calls using Authorization Token

---

## 🛠️ Tech Stack

### Frontend:

* React.js
* Axios

### Backend:

* Node.js
* Express.js

### Database:

* MongoDB

---

## 📂 Project Structure

/client  → React Frontend
/server  → Node.js Backend

---

## ⚙️ How It Works

* User logs in and receives a token
* Token is stored in localStorage
* Dashboard fetches notes using the token
* User can add new notes
* Notes are stored and retrieved from database

---

## 🚀 How to Run Locally

### 1️⃣ Clone Repository

```bash
git clone https://github.com/yourusername/mern-notes-app.git
cd mern-notes-app
```

### 2️⃣ Install Dependencies

Frontend:

```bash
cd client
npm install
npm start
```

Backend:

```bash
cd server
npm install
npm run dev
```

---

## 🔗 API Endpoints

* GET `/notes` → Fetch all notes
* POST `/notes` → Add a new note

---

## 📸 Screenshots

(Add dashboard UI screenshots here)

---

## 🎯 Future Improvements

* Edit & Delete Notes
* Search functionality
* Categories/Tags
* Dark mode UI
* Deployment (Render / Vercel)

---

## 👩‍💻 Author

S SANTHOSH KUMAR
MCA Final Year | MERN Stack Developer

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!
