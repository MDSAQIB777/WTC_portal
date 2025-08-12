# WTC Registration Portal

![Node.js](https://img.shields.io/badge/Node.js-v18.x-green)
![React](https://img.shields.io/badge/React-v18.x-blue)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-v12.x-lightblue)

<img width="1100" height="700" alt="image" src="https://github.com/user-attachments/assets/56f32cbb-72a5-4e6b-8856-b59bb6c1a32e" />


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
- **User Experience** – Intuitive UI, fully responsive design and team about section.
  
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

* **For more api enpoints vist docs present in main folder**
---

## 🧪 Testing

* **Current**: Manual testing during development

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
## 🙏 Acknowledgments

Special thanks to the **Supervisor Training Center, Indian Railways** for their guidance and support throughout the project.

## Some Glimpses
- **Trainee Lifecycle Management** – Registration, photo upload, and status updates.
  
<img width="1100" height="700" alt="image" src="https://github.com/user-attachments/assets/cf096f19-eb33-47c6-b14e-d4dcd04ea2cb" />

<img width="1100" height="700" alt="image" src="https://github.com/user-attachments/assets/bdbee885-8e45-4ca3-b9bb-a72adb6b00de" />
  
- **Data Retrieval & Reporting** – Flexible filtering, detailed views, and export options.
  
  <img width="1100" height="700" alt="image" src="https://github.com/user-attachments/assets/5d47a039-7500-4e1f-9c9b-4178d96c2e53" />
  <img width="1100" height="700" alt="image" src="https://github.com/user-attachments/assets/ce586153-1267-44d5-9d6b-e376c1d67526" />

- **Attendance Management** – Monthly prefill, editable records, and report generation.
  
  <img width="1100" height="700" alt="image" src="https://github.com/user-attachments/assets/21bdbf6b-9436-477a-90ae-cc0cf2d9bc8c" />
  <img width="1100" height="700" alt="image" src="https://github.com/user-attachments/assets/f215017c-a26e-408e-84f5-2f1d56408f98" />

- **Certificate Generation** – Multiple templates, dynamic data population, bulk download.
  
  <img width="1100" height="700" alt="image" src="https://github.com/user-attachments/assets/eed20b1a-369a-4941-b7b8-9c10d22938b0" />
  <img width="1100" height="700" alt="image" src="https://github.com/user-attachments/assets/27a8ffa1-164f-47db-81aa-62178a063fc8" />
  <img width="1100" height="700" alt="image" src="https://github.com/user-attachments/assets/8fcb1243-fa0c-4430-ad76-5f0ba1c42d28" />
  <img width="1100" height="700" alt="image" src="https://github.com/user-attachments/assets/6d34cce3-9ba7-4305-9873-9cd66af7ff89" />
  <img width="1100" height="700" alt="image" src="https://github.com/user-attachments/assets/270feba6-f44e-4789-8f2b-6b0dc07c3a1d" />
  <img width="1100" height="700" alt="image" src="https://github.com/user-attachments/assets/b45dcd0c-206c-427e-90b9-8421cfd1abf6" />
  
- **User Experience** – Intuitive UI, fully responsive design and team about section.
  
  <img width="1100" height="700" alt="image" src="https://github.com/user-attachments/assets/b17c331e-d6c0-4277-8724-315c6017e8dc" />
  <img width="1100" height="700" alt="image" src="https://github.com/user-attachments/assets/5f336025-63b2-469d-be9e-59167467198d" />
