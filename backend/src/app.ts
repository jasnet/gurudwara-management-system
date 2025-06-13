import express from 'express';
import bodyParser from 'body-parser';
// @ts-ignore
import cors from 'cors';
import eventRoutes from './routes/eventRoutes';

const app = express();

app.use(cors());
app.use(bodyParser.json());

// Routes
app.use('/api/events', eventRoutes);

export default app;