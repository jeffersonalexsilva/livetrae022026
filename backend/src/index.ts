import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth';
import consumptionRoutes from './routes/consumption';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors({
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Backend BFF is running');
});

app.use('/auth', authRoutes);
app.use('/consumption', consumptionRoutes);

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});
