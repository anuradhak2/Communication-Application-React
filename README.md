# Communication Application

A Full Stack Communication Portal developed using React, Spring Boot, and PostgreSQL.

## Features

- User Registration
- User Login
- User Management (View, Edit, Delete)
- Group Chat
- Document Upload
- Document Download
- Document Delete
- Spring Security Integration
- Bootstrap UI Components

## Technologies Used

### Frontend
- React JS - 19.2.6
- Axios - 1.18.1
- React Router DOM - 7.18.0
- Bootstrap - 5.3.8
- React Bootstrap

### Backend
- Spring Boot - v4.1.0
- Spring Security
- Spring Data JPA
- Maven

### Database
- PostgreSQL - pgAdmin 4 - 9.15

## Prerequisites

- Java 17+ / Java21
- Node.js
- PostgreSQL
- Maven
---

## Frontend Setup

Install dependencies:
npm install
Additional packages used:

```bash
npm install axios
npm install react-router-dom
npm install bootstrap
npm install react-bootstrap
```

Run application:

```bash
npm run dev
```

---

## Backend Setup

Update Maven dependencies:

```bash
mvn clean install
```

Run Spring Boot Application.

---

## Database

Create PostgreSQL database and update:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/communication
spring.datasource.username=postgres
spring.datasource.password=yourpassword
```

Tables used:

- users
- chat
- documents

## Author

Anuradha Kuruba
# ################################################################################################

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
"# Communication-Application-React" 
