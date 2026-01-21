import app from './app.js';
import { env } from './config/env.js';
import { connectDB } from './database/connect.js';

async function startServer() {
  await connectDB();

  app.listen(env.PORT, () => {
    console.log(`Backend running on port ${env.PORT}`);
  });
}

startServer();