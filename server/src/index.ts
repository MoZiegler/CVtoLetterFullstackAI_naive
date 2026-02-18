import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/', (req: Request, res: Response) => {
  res.json({
    message: 'CV to Cover Letter API',
    version: '1.0.0',
    endpoints: {
      health: 'GET /api/health',
      generateLetter: 'POST /api/generate-letter'
    }
  });
});

app.get('/api/health', (req: Request, res: Response) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

app.post('/api/generate-letter', async (req: Request, res: Response) => {
  try {
    const { cvText, jobDescription } = req.body;

    if (!cvText) {
      return res.status(400).json({ error: 'CV text is required' });
    }

    // TODO: Implement AI integration for letter generation
    // Placeholder response
    const coverLetter = `Dear Hiring Manager,

I am writing to express my interest in the position at your company.

[This is a placeholder. AI integration to be implemented.]

Sincerely,
[Your Name]`;

    res.json({ coverLetter });
  } catch (error) {
    console.error('Error generating letter:', error);
    res.status(500).json({ error: 'Failed to generate cover letter' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
