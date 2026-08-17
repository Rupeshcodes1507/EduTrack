import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mysql from 'mysql2/promise';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8091;

// Middleware
app.use(cors());
app.use(express.json());

// MySQL connection pool
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Test database connection
async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('✓ MySQL Connected Successfully');
    connection.release();
  } catch (error) {
    console.error('✗ MySQL Connection Error:', error.message);
    process.exit(1);
  }
}

testConnection();

// ============ USER API ROUTES ============
app.post('/user/register-user/', async (req, res) => {
  try {
    const { username, email, password, role } = req.body;
    const connection = await pool.getConnection();
    
    const [result] = await connection.execute(
      'INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, ?)',
      [username, email, password, role]
    );
    
    connection.release();
    res.status(201).json({ id: result.insertId, message: 'User registered successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/user/login-user/', async (req, res) => {
  try {
    const { username, password } = req.body;
    const connection = await pool.getConnection();
    
    const [rows] = await connection.execute(
      'SELECT * FROM users WHERE username = ? AND password = ?',
      [username, password]
    );
    
    connection.release();
    
    if (rows.length > 0) {
      res.json({ success: true, user: rows[0] });
    } else {
      res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/user/get-all-user/', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.execute('SELECT * FROM users');
    connection.release();
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/user/get-user-by-username/:username/', async (req, res) => {
  try {
    const { username } = req.params;
    const connection = await pool.getConnection();
    
    const [rows] = await connection.execute(
      'SELECT * FROM users WHERE username = ?',
      [username]
    );
    
    connection.release();
    
    if (rows.length > 0) {
      res.json(rows[0]);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/user/update-user/', async (req, res) => {
  try {
    const { username, email, role } = req.body;
    const connection = await pool.getConnection();
    
    await connection.execute(
      'UPDATE users SET email = ?, role = ? WHERE username = ?',
      [email, role, username]
    );
    
    connection.release();
    res.json({ message: 'User updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/user/delete-user-by-username/', async (req, res) => {
  try {
    const { username } = req.query;
    const connection = await pool.getConnection();
    
    await connection.execute('DELETE FROM users WHERE username = ?', [username]);
    
    connection.release();
    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/user/get-all-faculty/', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.execute(
      "SELECT * FROM users WHERE role = 'faculty' OR role = 'Faculty'"
    );
    connection.release();
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ STUDENT API ROUTES ============
app.post('/student/add-student/', async (req, res) => {
  try {
    const { name, email, enrollment_id, class_name } = req.body;
    const connection = await pool.getConnection();
    
    const [result] = await connection.execute(
      'INSERT INTO students (name, email, enrollment_id, class_name) VALUES (?, ?, ?, ?)',
      [name, email, enrollment_id, class_name]
    );
    
    connection.release();
    res.status(201).json({ id: result.insertId, message: 'Student added successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/student/get-all-students/', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.execute('SELECT * FROM students');
    connection.release();
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/student/update-student/', async (req, res) => {
  try {
    const { id, name, email, enrollment_id, class_name } = req.body;
    const connection = await pool.getConnection();
    
    await connection.execute(
      'UPDATE students SET name = ?, email = ?, enrollment_id = ?, class_name = ? WHERE id = ?',
      [name, email, enrollment_id, class_name, id]
    );
    
    connection.release();
    res.json({ message: 'Student updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/student/delete-student/:id/', async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();
    
    await connection.execute('DELETE FROM students WHERE id = ?', [id]);
    
    connection.release();
    res.json({ message: 'Student deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ SUBJECT API ROUTES ============
app.post('/subject/add-subject/', async (req, res) => {
  try {
    const { name, code, faculty_username } = req.body;
    const connection = await pool.getConnection();
    
    const [result] = await connection.execute(
      'INSERT INTO subjects (name, code, faculty_username) VALUES (?, ?, ?)',
      [name, code, faculty_username]
    );
    
    connection.release();
    res.status(201).json({ id: result.insertId, message: 'Subject added successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/subject/get-all-subjects/', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.execute('SELECT * FROM subjects');
    connection.release();
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/subject/update-subject/', async (req, res) => {
  try {
    const { id, name, code, faculty_username } = req.body;
    const connection = await pool.getConnection();
    
    await connection.execute(
      'UPDATE subjects SET name = ?, code = ?, faculty_username = ? WHERE id = ?',
      [name, code, faculty_username, id]
    );
    
    connection.release();
    res.json({ message: 'Subject updated successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/subject/delete-subject/:id/', async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await pool.getConnection();
    
    await connection.execute('DELETE FROM subjects WHERE id = ?', [id]);
    
    connection.release();
    res.json({ message: 'Subject deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ ATTENDANCE API ROUTES ============
app.post('/attendance/take-attendance/', async (req, res) => {
  try {
    const { faculty_username, subject_id, student_id, date, status } = req.body;
    const connection = await pool.getConnection();
    
    const [result] = await connection.execute(
      'INSERT INTO attendance (faculty_username, subject_id, student_id, date, status) VALUES (?, ?, ?, ?, ?)',
      [faculty_username, subject_id, student_id, date, status]
    );
    
    connection.release();
    res.status(201).json({ id: result.insertId, message: 'Attendance recorded successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/attendance/get-all-attendance-records/', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.execute('SELECT * FROM attendance');
    connection.release();
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/attendance/get-attendance/:faculty_username/:subject_id/:date', async (req, res) => {
  try {
    const { faculty_username, subject_id, date } = req.params;
    const connection = await pool.getConnection();
    
    const [rows] = await connection.execute(
      'SELECT * FROM attendance WHERE faculty_username = ? AND subject_id = ? AND date = ?',
      [faculty_username, subject_id, date]
    );
    
    connection.release();
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 Server running on http://localhost:${PORT}`);
  console.log(`📡 Frontend should connect to: http://localhost:${PORT}\n`);
});
