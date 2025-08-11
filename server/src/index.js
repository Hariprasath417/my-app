const http = require('http');
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const mongoose = require('mongoose');
const { Server } = require('socket.io');
require('dotenv').config();

const eventsRouter = require('./routes/events');
const searchRouter = require('./routes/search');
const { initializeSocket } = require('./socket');
const { seedSampleData, simulateDensityUpdates } = require('./seed');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/smart_crowd';
const PORT = process.env.PORT || 4000;

async function connectMongo() {
  if (MONGO_URI === 'memory') {
    const { MongoMemoryServer } = require('mongodb-memory-server');
    const mem = await MongoMemoryServer.create();
    const uri = mem.getUri();
    await mongoose.connect(uri, { autoIndex: true });
    console.log('Connected to in-memory MongoDB');
    return;
  }
  try {
    await mongoose.connect(MONGO_URI, { autoIndex: true });
    console.log('Connected to MongoDB at', MONGO_URI);
  } catch (err) {
    console.warn('Failed to connect to MongoDB. Falling back to in-memory.', err.message);
    const { MongoMemoryServer } = require('mongodb-memory-server');
    const mem = await MongoMemoryServer.create();
    const uri = mem.getUri();
    await mongoose.connect(uri, { autoIndex: true });
    console.log('Connected to in-memory MongoDB');
  }
}

async function start() {
  await connectMongo();

  const app = express();
  app.use(cors());
  app.use(morgan('dev'));
  app.use(express.json());

  const server = http.createServer(app);
  const io = new Server(server, {
    cors: {
      origin: '*',
    },
  });
  app.set('io', io);

  // Routes
  app.get('/api/health', (req, res) => res.json({ status: 'ok' }));
  app.use('/api/events', eventsRouter);
  app.use('/api/search', searchRouter);

  initializeSocket(io);

  // Seed sample event if none exists
  await seedSampleData();

  // Start simulation loop to emit real-time density updates
  simulateDensityUpdates(io);

  server.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error('Failed to start server', err);
  process.exit(1);
});