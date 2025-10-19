# School Managemwnt - Server 🏫

[![Node.js](https://img.shields.io/badge/Node.js-v18-blue.svg)](https://nodejs.org)
[![Express](https://img.shields.io/badge/Express-v5-green.svg)](https://expressjs.com)
[![MongoDB](https://img.shields.io/badge/MongoDB-v6-orange.svg)](https://www.mongodb.com)

This repository contains the backend server code for the School Project application, a comprehensive school management system.

## 🚀 Features

### 📱 Authentication & Authorization
- JWT-based authentication
- Role-based access control
- Password encryption
- Session management
- Token refresh system

### 📊 Student Management
- CRUD operations for students
- Grade management
- Attendance tracking
- Class assignment
- Performance analytics

### 📋 Teacher Management
- CRUD operations for teachers
- Class assignment
- Schedule management
- Grade entry
- Communication tools

### 📅 Schedule Management
- Weekly class scheduling
- Exam scheduling
- Subject allocation
- Time table management
- Conflict detection

### 📈 Grade Management
- Grade entry system
- Grade calculation
- Report generation
- Performance analytics
- Grade distribution

### 📧 Email Integration
- Student notifications
- Teacher notifications
- Parent notifications
- Automated emails
- Custom email templates

## 🛠️ Technologies

### Backend
- Node.js 18
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt
- nodemailer
- cors
- dotenv
- helmet

### Development Tools
- VSCode
- Git
- Node.js
- npm
- Postman

## 🔑 Permission Levels

### Admin 🛠️
- Full access to all features
- User management
- System settings
- Role assignment
- Data backup
- System maintenance

### Teacher 📚
- Class management
- Grade entry
- Schedule view
- Student attendance
- Communication tools

### Student 👨‍🎓
- Grade viewing
- Schedule view
- Attendance tracking
- Personal profile
- Progress reports

## 📦 Setup

1. Clone the repository:
```bash
    git clone https://github.com/nechami795/school-management-server.git
```

2. Install dependencies:
```bash
    npm install
```

3. Create a `.env` file:
```
    PORT=3000
    MONGODB_CONNECT=your_mongodb_connection_string
    EMAIL=your_email
    EMAIL_PASSWORD=your_email_password
    JWT_SECRET_KEY=your_jwt_secret
```

4. Start the server:
```bash
    npm start
```

## 📚 Client Repository

The frontend client code is available in:
[school-management-client](https://github.com/nechami795/school-management-client)
