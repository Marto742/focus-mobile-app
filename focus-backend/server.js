// server.mjs
import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

const app = express();
const prisma = new PrismaClient();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Welcome route
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to FOCUS App! 🎯' });
});

// Get all users
app.get('/users', async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: 'Something went wrong!' });
  }
});

// Create a new user
app.post('/users', async (req, res) => {
  try {
    const { email, name, password } = req.body;
    const newUser = await prisma.user.create({
      data: { email, name, password }
    });
    res.json(newUser);
  } catch (error) {
    res.status(500).json({ error: 'Could not create user' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
