import 'dotenv/config';
import express from 'express';
import { createServer } from 'http';
import cors from 'cors';
import { Server } from 'socket.io';

import connectDB from './src/config/db.js';
import { errorHandler } from './src/middlewares/errorMiddleware.js';
import { initSockets } from './src/sockets/gameSockets.js';

// Route Imports
import teamRoutes from './src/routes/teamRoutes.js';
import gameRoutes from './src/routes/gameRoutes.js';
import userRoutes from './src/routes/userRoutes.js';

const app = express();
const server = createServer(app);

// Initialize DB
connectDB();

// Setup Socket.io
const io = new Server(server, {
    cors: { origin: "*", methods: ["GET", "POST"] }
});
initSockets(io);
app.set('io', io); // Make io accessible in controllers if needed

// Middlewares
app.use(cors());
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));

// Routes
app.use('/api/teams', teamRoutes);
app.use('/api/game', gameRoutes);
app.use('/api/users', userRoutes);

// Health Check
app.get('/api/health', (req, res) => {
    res.status(200).json({ status: "Tech Heist Server is running! 🕶️💻" });
});

// Global Error Handler (Must be at the bottom)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
    console.log(`⚙️ Server is running at port : ${PORT}`);
});