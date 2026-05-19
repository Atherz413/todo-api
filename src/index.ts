import express from 'express';
import todosRouter from './routes/todos';

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());  // ← ต้องอยู่บรรทัดนี้ก่อน
app.use('/todos', todosRouter);  // ← routes ทีหลัง

// Logger
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// Routes
app.use('/todos', todosRouter);

// Error handler
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.message);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});