import express from 'express';
import cors from 'cors';
import { uploadRouter } from './controllers/upload.js';
import { analyticsRouter } from './controllers/analytics.js';
import { goalsRouter } from './controllers/goals.js';

const app = express();
app.use(cors());
app.use(express.json({limit: '10mb'}));

app.get('/health', (_req, res) => res.json({ok:true}));
app.use('/upload', uploadRouter);
app.use('/analytics', analyticsRouter);
app.use('/goals', goalsRouter);

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`Backend running on http://localhost:${port}`));