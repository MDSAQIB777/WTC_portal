# WTC Registration Portal

![Node.js](https://img.shields.io/badge/Node.js-v18.x-green)
![React](https://img.shields.io/badge/React-v18.x-blue)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-v12.x-lightblue)
![License: MIT](https://img.shields.io/badge/License-MIT-yellow)
<img width="1360" height="768" alt="image" src="https://github.com/user-attachments/assets/56f32cbb-72a5-4e6b-8856-b59bb6c1a32e" />


## 📌 Overview
The **WTC Registration Portal** is a web-based application developed for the **Workshop Training Center (WTC)** of Northern Railways, Charbagh, Lucknow.  
It modernizes administrative processes related to trainee management, attendance tracking, and certificate issuance, transitioning from manual methods to a streamlined digital workflow.

**Key benefits:**
- Enhanced operational efficiency  
- Reduced human error  
- Improved data accuracy & accessibility  

---

## 📂 Table of Contents
1. [Features](#-features)
2. [Technologies Used](#-technologies-used)
3. [Project Setup](#-project-setup)
4. [Project Structure](#-project-structure)
5. [API Endpoints](#-api-endpoints)
6. [Testing](#-testing)
7. [Deployment](#-deployment)
8. [Team](#-team)
9. [License](#-license)
10. [Acknowledgments](#-acknowledgments)

---

## 🚀 Features
- **Trainee Lifecycle Management** – Registration, photo upload, and status updates.
- **Data Retrieval & Reporting** – Flexible filtering, detailed views, and export options.
- **Attendance Management** – Monthly prefill, editable records, and report generation.
- **Certificate Generation** – Multiple templates, dynamic data population, bulk download.
- **User Experience** – Intuitive UI, dark/light mode, fully responsive design.

---

## 🛠 Technologies Used
### Backend
- **Node.js** – JavaScript runtime  
- **Express.js** – REST API framework  
- **PostgreSQL** – Relational database  
- **pg** – PostgreSQL client for Node.js  
- **multer** – Middleware for file uploads  

### Frontend
- **React.js** – UI library  
- **Material-UI** – UI framework  
- **React Router DOM** – Client-side routing  
- **Axios** – HTTP client  
- **jsPDF & html2canvas** – PDF generation libraries  

---

## ⚙ Project Setup
### Prerequisites
- Node.js (v18.x or higher)
- PostgreSQL (v12 or higher)
- Git

### Installation
#### 1. Clone the repository
```bash
git clone https://github.com/sahil2431/wtc_details
cd wtc_details
````

#### 2. Backend Setup

```bash
cd backend
npm install
```

* **Database setup**:

```bash
psql -U your_pg_user -d postgres -c "CREATE DATABASE wtc_db;"
psql -U your_pg_user -d wtc_db -f database.txt
```

* **Environment variables (`.env`)**:

```
DATABASE_USER=postgres
DATABASE_HOST=localhost
DATABASE_NAME=wtc_db
DATABASE_PASSWORD=your_pgadmin_password
DATABASE_PORT=5432
```

#### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

---

## ▶ Running the Application

**Backend**:

```bash
cd backend
npm run dev
```

Runs on: `http://localhost:5000`

**Frontend**:

```bash
cd frontend
npm start
```

Opens at: `http://localhost:3000`

---

## 📁 Project Structure

### Backend

```
backend/
 ├── controllers/   # Business logic & API handlers
 ├── middleware/    # Request pre-processing
 ├── routes/        # API endpoints
 ├── services/      # Reusable logic
 └── app.js         # Server entry point
```

### Frontend

```
frontend/
 ├── src/Pages/      # Page components
 ├── src/components/ # UI components
 ├── src/styles/     # Custom CSS
 └── App.js          # Root component
```

---

## 🔗 API Endpoints

| Method | Endpoint                   | Description                 |
| ------ | -------------------------- | --------------------------- |
| POST   | `/users/register`          | Register a new trainee      |
| POST   | `/trainee/filter-trainees` | Filter trainee records      |
| GET    | `/attendance/monthPrefill` | Retrieve monthly attendance |
| POST   | `/certificate/generate`    | Generate certificates       |

---

## 🧪 Testing

* **Current**: Manual testing during development
* **Future**: Automated unit & integration tests with Jest + React Testing Library

---

## 🌐 Deployment

**Frontend build**:

```bash
cd frontend
npm run build
```

**Backend install**:

```bash
cd backend
npm install
```

**Steps**:

1. Prepare deployment server (Node.js, PostgreSQL installed)
2. Clone repo & install dependencies
3. Configure `.env` and database
4. Serve frontend build via static server
5. Start backend server

---

## 👥 Team

### Leadership

* **Director**: A. N. Siddiqui
* **Advisor**: Alok Dixit
* **Project Manager**: Manavendra Singh

### Development Team – Lucknow University

* **Team Lead**: Ayush Pal
* **Backend Developers**: Mohammad Sahil, Ayush Pal, Aditya Kant Kushwaha, Ayush Jindal
* **Frontend Developers**: Mohammad Saqib, Muklendra Pratap Rao, Abhinav Chaurasia, Harsh Singh

---

## 📜 License

Licensed under the **MIT License**. See [LICENSE](LICENSE) for details.

---

## 🙏 Acknowledgments

Special thanks to the **Workshop Training Center, Indian Railways** for their guidance and support throughout the project.

```

---

If you want, I can also add **screenshots, demo GIFs, and a live deployment link section** so your GitHub README looks more engaging and visual.  
That will make it stand out in recruiters’ eyes.
```
