import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Basic API route for Health Check
app.get('/api/status', (req, res) => {
  res.json({ status: 'ok', message: 'Backend is running', timestamp: new Date().toISOString() });
});

// Example route for Notice Board specific functionality (e.g. caching)
app.get('/api/notices', (req, res) => {
  res.json({ notices: [], message: 'Future endpoint for cached notices' });
});

app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});
