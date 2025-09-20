# Machine Test for MERN Stack Developer

##  Objective
To implement a basic MERN stack application with **Admin Login**, **Agent Management**, and **CSV Upload & Distribution** features.

##  Features

### 1. **User Login**
- Login with Email & Password.
- Authentication via **JWT (JSON Web Tokens)**.
- Validates credentials against MongoDB.
- Redirects authenticated users to the **Dashboard**.
- Error handling for invalid credentials.

### 2. **Agent Management**
- Admin can add agents with:
  - Name
  - Email
  - Mobile Number (with country code)
  - Password
- Agents stored securely in MongoDB.

### 3. **CSV Upload & Distribution**
- Upload files in `.csv`, `.xlsx`, or `.xls` format.
- Validate file type and structure.
- File must contain:
  - **FirstName** (Text)
  - **Phone** (Number)
  - **Notes** (Text)
- Distributes uploaded tasks **equally among 5 agents**.
  - Example: 25 tasks → 5 per agent.
  - Remainders distributed sequentially.
- Distributed tasks saved in MongoDB.
- Dashboard displays tasks for each agent.

---

##  Tech Stack

- **Frontend:** React.js (Vite) + TailwindCSS  
- **Backend:** Node.js + Express.js  
- **Database:** MongoDB  
- **Authentication:** JWT  

---

##  Setup Instructions

###  Prerequisites
- Node.js (>= 18)
- pnpm (preferred package manager)
- MongoDB (local or cloud instance, e.g., MongoDB Atlas)

###  Clone the Repository
git clone <repo-url>
cd <repo-folder>
 Backend Setup
cd backend
pnpm install
Create a .env file inside backend/ with:

PORT=3000
MONGO_URI=<your-mongodb-connection-string>
JWT_SECRET=kaushal_2526
Start backend:

pnpm run dev
 # Frontend Setup
cd frontend
pnpm install
pnpm run dev
App runs on:

Frontend: http://localhost:5173

Backend API: http://localhost:3000

# Project Structure
bash
Copy code
/backend
 ├── src/
  ├── models/
  ├── routes/
  ├── middleware/
  └── app.js

/frontend
 ├── src/
 │   ├── pages/
 │   ├── components/
 │   ├── context/
 │   └── App.jsx

 ---



##  Notes
- Authentication with JWT
- Agent management features
- CSV upload and task distribution
- Clean code and reusable components