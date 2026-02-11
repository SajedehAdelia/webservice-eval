import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import { logger } from 'hono/logger';
import { connectDB } from './db';
import { vinylRoutes } from './routes/vinyls';
import { groupRoutes } from './routes/groups';
import dotenv from 'dotenv';

import { cors } from 'hono/cors';

dotenv.config();

const app = new Hono();

app.use('*', logger());
app.use('*', cors());

connectDB();

app.get('/', (c) => c.text('Record Store API'));

app.route('/vinyls', vinylRoutes);
app.route('/groups', groupRoutes);

const port = Number(process.env.PORT) || 3000;
console.log(`Server is running on port ${port}`);

serve({
    fetch: app.fetch,
    port
});

export default app;
