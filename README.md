# Student Management System

A full-stack student management application built with Spring Boot (JDBC) and React (Vite). This project performs CRUD operations on a PostgreSQL database using JdbcTemplate without any ORM.

## Tech Stack

- **Backend:** Spring Boot 3.2.5, JdbcTemplate, PostgreSQL
- **Frontend:** React 18, Vite, Tailwind CSS
- **Build Tool:** Maven

## Project Structure

```
testProject/
  pom.xml
  src/
    main/
      java/com/example/testProject/
        controller/StudentController.java
        entity/Student.java
        repository/StudentRepository.java
        repository/StudentRepositoryImpl.java
        service/StudentService.java
        service/StudentServiceImpl.java
        TestProjectApplication.java
      resources/
        application.properties
        schema.sql
        static/index.html
  frontend/
    src/
      components/StudentModal.jsx
      App.jsx
      main.jsx
      index.css
    index.html
    vite.config.js
    tailwind.config.js
    package.json
```

## Prerequisites

- Java 21 or higher
- Maven 3.9 or higher
- PostgreSQL (running on localhost:5432)
- Node.js 18 or higher

## Database Setup

1. Make sure PostgreSQL is running.
2. Create a database named `Test`:
   ```sql
   CREATE DATABASE "Test";
   ```
3. The application will automatically create the `student` table on startup using `schema.sql`.

## How to Run

### Step 1 - Start the Backend

Open a terminal in the project root (`testProject/`) and run:

```bash
mvn spring-boot:run
```

This starts the Spring Boot API server on `http://localhost:8080`.

### Step 2 - Install Frontend Dependencies (first time only)

Open a second terminal, navigate to the `frontend/` folder, and run:

```bash
cd frontend
npm install
```

### Step 3 - Start the Frontend

In the same terminal, run:

```bash
npm run dev
```

This starts the React development server on `http://localhost:5173`.

### Step 4 - Open the Application

Open your browser and go to:

```
http://localhost:5173
```

## REST API Endpoints

| Method | Endpoint          | Description              |
|--------|-------------------|--------------------------|
| POST   | /students         | Create a new student     |
| GET    | /students         | Retrieve all students    |
| GET    | /students/{id}    | Retrieve a student by ID |
| PUT    | /students/{id}    | Update a student         |
| DELETE | /students/{id}    | Delete a student         |

## Architecture

This project follows a layered architecture:

- **Controller Layer** - Handles HTTP requests and responses
- **Service Layer** - Contains business logic (interface + implementation)
- **Repository Layer** - Manages database operations using JdbcTemplate (interface + implementation)

All SQL queries are written manually. No ORM (Hibernate) is used.
