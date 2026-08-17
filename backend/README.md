# EduTrack Backend Server

Node.js + Express + MySQL backend for EduTrack Pro UI

## Setup Instructions

### 1. Install MySQL
- Download and install from https://dev.mysql.com/downloads/mysql/
- Start MySQL Server

### 2. Create Database
Open MySQL command line or MySQL Workbench and run:
```sql
-- Copy all commands from database.sql file and run them
```

Or use the terminal:
```bash
mysql -u root -p < backend/database.sql
```

### 3. Install Dependencies
```bash
cd backend
npm install
```

### 4. Configure Environment
Edit `.env` file with your MySQL credentials:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=edutrack_db
PORT=8091
```

### 5. Start Backend Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will run on `http://localhost:8091`

## API Endpoints

### User Routes
- `POST /user/register-user/` - Register new user
- `POST /user/login-user/` - Login user
- `GET /user/get-all-user/` - Get all users
- `GET /user/get-user-by-username/:username/` - Get user by username
- `PUT /user/update-user/` - Update user
- `DELETE /user/delete-user-by-username/` - Delete user
- `GET /user/get-all-faculty/` - Get all faculty

### Student Routes
- `POST /student/add-student/` - Add student
- `GET /student/get-all-students/` - Get all students
- `PUT /student/update-student/` - Update student
- `DELETE /student/delete-student/:id/` - Delete student

### Subject Routes
- `POST /subject/add-subject/` - Add subject
- `GET /subject/get-all-subjects/` - Get all subjects
- `PUT /subject/update-subject/` - Update subject
- `DELETE /subject/delete-subject/:id/` - Delete subject

### Attendance Routes
- `POST /attendance/take-attendance/` - Record attendance
- `GET /attendance/get-all-attendance-records/` - Get all attendance records
- `GET /attendance/get-attendance/:faculty_username/:subject_id/:date` - Get attendance for specific date

## Frontend Connection

Your React frontend is already configured to connect to this backend.
The `.env` file in the frontend root is set to:
```
VITE_API_URL=http://localhost:8091
```

Make sure both frontend and backend are running:
- Frontend: `npm run dev` (in root folder)
- Backend: `npm run dev` (in backend folder)
