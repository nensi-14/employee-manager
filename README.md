# Employee Manager

A full-stack Employee Management application built using Spring Boot and React.

The application allows users to manage employee records through a web interface. It supports creating, viewing, searching, updating, and deleting employee details.

## Features

- Add new employees with form validation.
- View all employee records in a structured table.
- Search employees by name or employee ID.
- Search results prioritise earlier matching characters, with alphabetical ordering for ties.
- Filter employees by department using a dropdown.
- Combine name/ID search with department filtering.
- Display employees in ascending employee ID order by default.
- View and update existing employee information.
- Delete employees with confirmation.
- Handle loading, empty, and server-error states.
- Display validation and API error messages.

## Technology Stack

### Frontend
- React
- JavaScript
- HTML
- CSS
- Axios
- React Router
- Vite

### Backend
- Java 17
- Spring Boot
- Spring Data JPA
- Spring Validation
- REST APIs
- Maven

### Database
- H2 Database

### Tools
- IntelliJ IDEA
- Visual Studio Code
- Postman
- Git and GitHub

## How to Run the Project

### Prerequisites
- Java 17 or later
- Node.js and npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/nensi-14/employee-manager.git
cd employee-manager
```

### 2. Start the Backend

Open a terminal and run:

```bash
cd backend
./mvnw spring-boot:run
```

The backend will start at:

`http://localhost:8080`

### 3. Start the Frontend

Open a second terminal from the project root and run:

```bash
cd frontend
npm install
npm run dev
```

Open the application at:

`http://localhost:5173`

## API Endpoints

Base URL: `http://localhost:8080/api/employees`

| Method |            Endpoint               |              Description               |

|  POST  |          `/api/employees`         | Create a new employee                  |
|  GET   |          `/api/employees`         | Retrieve all employees                 |
|  GET   | `/api/employees?search={keyword}` | Search employees by name or department |
|  GET   |          `/api/employees/{id}`    | Retrieve an employee by ID             |
|  PUT   |          `/api/employees/{id}`    | Update employee details                |
| DELETE |          `/api/employees/{id}`    | Delete an employee                     |


## Database

The application uses an H2 in-memory database with Spring Data JPA.

- Employee records are stored in the H2 database.
- Sample employee records are inserted automatically when the application starts and the database is empty.
- The H2 database console is enabled for viewing and inspecting database records.

H2 Console:

`http://localhost:8080/h2-console`

Note: Since the application uses an in-memory database, data is temporary and is generally lost when the backend application stops.

## Screenshots

### 1. Employee List

Displays employee records with name/ID search, department filtering, and Edit/Delete actions.

![Employee List](screenshots/employee-list.png)

### 2. Add Employee

Allows users to add new employees through a validated form.

![Add Employee](screenshots/add-employee.png)

### 3. Edit Employee

Allows users to view and update existing employee information.

![Edit Employee](screenshots/edit-employee.png)