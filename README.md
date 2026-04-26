# User Profile Management System 👤

A secure, full-stack profile management application built with **Node.js**, **Express.js**, and **MySQL**, featuring a modern **Neumorphic UI** crafted with standard **CSS** and **Bootstrap**. [cite_start]This project was developed as part of the Web Design and Development Laboratory at Walchand College of Engineering[cite: 1, 13, 33].

## ✨ Features

* [cite_start]**Secure Authentication**: User registration and login powered by **JSON Web Tokens (JWT)** for secure session management[cite: 15].
* [cite_start]**Profile CRUD**: Full capability to **Create, View, Edit, and Delete** user profiles[cite: 16].
* **Personal Information Management**: Users can manage details including:
    * [cite_start]Full Name [cite: 14]
    * [cite_start]Email Address [cite: 14]
    * [cite_start]Phone Number [cite: 14]
    * [cite_start]Physical Address [cite: 14]
* [cite_start]**Avatar Uploads**: Support for profile picture uploads with file paths securely stored in the **MySQL database**[cite: 17].
* **Neumorphic UI/UX**: A sleek, "Soft UI" aesthetic using custom CSS shadows to provide a modern feel without heavy styling frameworks.

## 🛠️ Tech Stack

* [cite_start]**Frontend**: React.js, Bootstrap (Layout), Custom CSS (Neumorphism)[cite: 4].
* [cite_start]**Backend**: Node.js, Express.js[cite: 4, 5].
* [cite_start]**Database**: MySQL[cite: 4].
* [cite_start]**Security**: JWT (Authentication), Multer (File Uploads)[cite: 15, 17].

## 🚀 Getting Started (Ubuntu)

### Prerequisites
Ensure you have **Node.js**, **npm**, and **MySQL Server** installed on your Ubuntu machine.

### Installation

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/YOUR_USERNAME/user-profile-management.git
    cd user-profile-management
    ```

2.  **Database Setup**
    Log into MySQL and create the schema:
    ```sql
    CREATE DATABASE profile_db;
    ```

3.  **Backend Configuration**
    Navigate to the `backend` folder, install dependencies, and create a `.env` file for your `DB_PASSWORD` and `JWT_SECRET`.
    ```bash
    cd backend
    npm install
    ```

4.  **Frontend Setup**
    Navigate to the `frontend` folder and install React dependencies:
    ```bash
    cd ../frontend
    npm install
    ```

## 📂 Project Structure
* `/backend`: Express API, JWT middleware, and MySQL controllers.
* `/frontend`: React components styled with Neumorphic CSS.
* [cite_start]`/uploads`: Directory for storing profile images[cite: 17].

---
