import { FastifyInstance } from 'fastify';
import { registerController, loginController } from '../controllers/authController';

export async function authRoutes(fastify: FastifyInstance) {
    // POST /auth/register
    fastify.post('/auth/register', {
        schema: {
            body: {
                type: 'object',
                required: ['email'],
                properties: {
                    email: { type: 'string', format: 'email' },
                    name: { type: 'string' },
                },
            },
        },
    }, registerController);

    // POST /auth/login
    fastify.post('/auth/login', {
        schema: {
            body: {
                type: 'object',
                required: ['email'],
                properties: {
                    email: { type: 'string', format: 'email' },
                },
            },
        },
    }, loginController);
}
