# CareerTrack – Job Application Management System

**CareerTrack** is a full-stack web application that helps job seekers manage companies, job openings, and application statuses in one place. Built with **Java, Spring Boot, MySQL, and React (Vite)** using **JWT-based authentication** and a clean **Controller → Service → Repository** architecture.

---

## Features

- **Authentication & Security**
  - User Registration & Login with **BCrypt** password hashing
  - Stateless **JWT Authentication** (`jjwt`) and **Spring Security**
  - Per-user data isolation (users can only access their own companies, jobs, applications, and profile)
  - Automatic JWT attachment via an **Axios request interceptor**
- **Profile & Account Management**
  - View account details (`fullName`, `email`, `phone`, `createdAt`)
  - Update `fullName` and `phone` (with `email` kept read-only for JWT token integrity)
  - **Change Password** with current password verification, confirmation match check, reuse prevention, and BCrypt re-hashing
- **Company Management**
  - Add, View, Update, and Delete companies
- **Job Management**
  - Add, View, Update, and Delete job openings linked to companies
  - Filter jobs by company
  - One-click **Apply** directly from the Jobs table
- **Job Application Tracking**
  - Apply for saved jobs (prevents duplicate applications at both Service & DB levels)
  - View all applications with color-coded status badges
  - Update status inline (`APPLIED`, `INTERVIEW_SCHEDULED`, `SELECTED`, `REJECTED`) while preserving existing notes
  - Withdraw (delete) applications
- **Dashboard Summary**
  - Live counts computed from MySQL: **Total Applications**, **Applied**, **Interview Scheduled**, **Selected**, and **Rejected**
- **Developer & UI Polish**
  - Request/Response DTOs with Bean Validation (`@Valid`)
  - Centralized error handling via `@RestControllerAdvice` (`GlobalExceptionHandler`)
  - Configured **CORS** for local React development
  - Interactive API documentation via **Swagger UI**
  - Custom **CareerTrack** SVG logo and favicon

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React.js (Vite), JavaScript, HTML5, CSS3, Axios, React Router DOM |
| **Backend** | Java 21, Spring Boot 3, Spring MVC, Spring Data JPA, Hibernate, Spring Security, JWT (`jjwt` 0.12.6), Lombok, Bean Validation |
| **Database** | MySQL |
| **API Docs / Testing** | Swagger UI (`springdoc-openapi`), Postman |

---

## Database Relationships

```text
User (1) ──── (N) Company (1) ──── (N) Job
  │                                     │
  └────── (N) JobApplication (N) ───────┘
```

- `job_applications` enforces a **unique constraint** on `(user_id, job_id)` so the same user cannot apply twice to the same job.
- `status` is stored as `EnumType.STRING` (`APPLIED`, `INTERVIEW_SCHEDULED`, `SELECTED`, `REJECTED`).
- No separate `dashboard` table is used — summary counts are calculated live using JPA `countBy...` queries.

---

## Project Structure

### Backend (`com.backend`)
```text
src/main/java/com/backend/
├── config/          # SecurityConfig (JWT filter chain, BCrypt, CORS)
├── controller/      # AuthController, UserController, CompanyController, JobController, JobApplicationController, DashboardController
├── dto/
│   ├── request/     # RegisterRequest, LoginRequest, UpdateProfileRequest, ChangePasswordRequest, CompanyRequest, JobRequest, JobApplicationRequest, ApplicationStatusRequest
│   └── response/    # AuthResponse, UserProfileResponse, CompanyResponse, JobResponse, JobApplicationResponse, DashboardResponse
├── entity/          # User, Company, Job, JobApplication, ApplicationStatus
├── exception/       # GlobalExceptionHandler
├── repository/      # UserRepository, CompanyRepository, JobRepository, JobApplicationRepository
├── security/        # JwtService, JwtAuthenticationFilter
└── service/         # UserService, CompanyService, JobService, JobApplicationService, DashboardService
```

### Frontend (`careertrack-frontend`)
```text
careertrack-frontend/
├── public/
│   └── favicon.svg      # Custom CareerTrack logo & tab icon
├── src/
│   ├── api/             # axios.js (baseURL + JWT request interceptor)
│   ├── components/      # Navbar.jsx, ProtectedRoute.jsx
│   ├── pages/           # Login, Register, Dashboard, Companies, Jobs, Applications, Profile
│   ├── utils/           # auth.js (localStorage helpers)
│   ├── App.jsx          # Route configuration
│   └── index.css        # Shared responsive stylesheet
├── index.html
└── vite.config.js
```

---

## REST API Endpoints

| Module | Method | Endpoint | Auth Required | Description |
| :--- | :--- | :--- | :---: | :--- |
| **Auth** | `POST` | `/api/auth/register` | No | Register a new user |
| **Auth** | `POST` | `/api/auth/login` | No | Login and receive JWT token |
| **Profile** | `GET` | `/api/users/profile` | Yes | Get logged-in user's profile |
| **Profile** | `PUT` | `/api/users/profile` | Yes | Update `fullName` and `phone` |
| **Profile** | `PUT` | `/api/users/change-password` | Yes | Change account password |
| **Company** | `POST` | `/api/companies` | Yes | Add a new company |
| **Company** | `GET` | `/api/companies` | Yes | List user's companies |
| **Company** | `GET` | `/api/companies/{id}` | Yes | Get a single company |
| **Company** | `PUT` | `/api/companies/{id}` | Yes | Update a company |
| **Company** | `DELETE` | `/api/companies/{id}` | Yes | Delete a company |
| **Job** | `POST` | `/api/jobs` | Yes | Add a new job |
| **Job** | `GET` | `/api/jobs` | Yes | List all jobs for the user |
| **Job** | `GET` | `/api/jobs/company/{companyId}` | Yes | List jobs by company |
| **Job** | `GET` | `/api/jobs/{id}` | Yes | Get a single job |
| **Job** | `PUT` | `/api/jobs/{id}` | Yes | Update a job |
| **Job** | `DELETE` | `/api/jobs/{id}` | Yes | Delete a job |
| **Application** | `POST` | `/api/applications` | Yes | Apply for a job |
| **Application** | `GET` | `/api/applications` | Yes | List user's applications |
| **Application** | `GET` | `/api/applications/{id}` | Yes | Get a single application |
| **Application** | `PUT` | `/api/applications/{id}/status` | Yes | Update status & optional notes |
| **Application** | `DELETE` | `/api/applications/{id}` | Yes | Withdraw an application |
| **Dashboard** | `GET` | `/api/dashboard` | Yes | Get application status counts |

> For protected endpoints, send the header: `Authorization: Bearer <your_jwt_token>`

---

## How to Run Locally

### Prerequisites
- **Java 21** & Maven
- **Node.js** (v18+) & npm
- **MySQL** running on `localhost:3306`

### 1. Backend Setup
1. Open `src/main/resources/application.properties` and configure your local credentials *(never commit real passwords or secrets to GitHub)*:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/careertrack_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true
   spring.datasource.username=<YOUR_MYSQL_USERNAME>
   spring.datasource.password=<YOUR_MYSQL_PASSWORD>
   spring.jpa.hibernate.ddl-auto=update

   jwt.secret=<YOUR_BASE64_SECRET_KEY>
   jwt.expiration=86400000
   ```
2. Run the Spring Boot server:
   ```bash
   ./mvnw spring-boot:run
   ```
   - Backend runs at: `http://localhost:8080`
   - Swagger UI: `http://localhost:8080/swagger-ui.html`

### 2. Frontend Setup
```bash
cd careertrack-frontend
npm install
npm run dev
```
- Frontend runs at: `http://localhost:5173`

---

## Future Enhancements
- Search bar & filter applications by status
- Interview date/time and round tracking
- Edit application notes directly from the table
- Deployment (Docker / Render / Vercel)

---

## Author
Built as a **Java Full Stack Developer** portfolio project.
