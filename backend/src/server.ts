import 'dotenv/config';
import Fastify from 'fastify';
import cors from '@fastify/cors';
import { authRoutes } from './routes/authRoutes';

const fastify = Fastify({ logger: true });

// ─── Plugins ──────────────────────────────────────────────────────────────────
fastify.register(cors, {
    origin: ['http://localhost:3000', 'http://localhost:3001'],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true,
});

// ─── Health Check ────────────────────────────────────────────────────────────
fastify.get('/', async () => {
    return { status: '✅ StreamAI Backend is Live!', version: '1.0.0' };
});

// ─── Routes ──────────────────────────────────────────────────────────────────
fastify.register(authRoutes);

// ─── Start Server ─────────────────────────────────────────────────────────────
const start = async () => {
    try {
        await fastify.listen({ port: 5000, host: '0.0.0.0' });
        console.log('🚀 StreamAI Backend running at http://localhost:5000');
    } catch (err) {
        fastify.log.error(err);
        process.exit(1);
    }
};

start();