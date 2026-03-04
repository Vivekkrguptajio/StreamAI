import { PrismaClient } from '@prisma/client';
import { FastifyRequest, FastifyReply } from 'fastify';

const prisma = new PrismaClient();

// ─── Register ────────────────────────────────────────────────────────────────
export async function registerController(
    request: FastifyRequest<{ Body: { email: string; name?: string } }>,
    reply: FastifyReply
) {
    const { email, name } = request.body;

    if (!email) {
        return reply.status(400).send({ error: 'Email is required' });
    }

    try {
        const existing = await prisma.user.findUnique({ where: { email } });
        if (existing) {
            return reply.status(409).send({ error: 'User already exists with this email.' });
        }

        const user = await prisma.user.create({
            data: { email, name: name ?? null },
            select: { id: true, email: true, name: true },
        });

        return reply.status(201).send({ message: 'Account created successfully!', user });
    } catch (error) {
        request.log.error(error);
        return reply.status(500).send({ error: 'Registration failed. Please try again.' });
    }
}

// ─── Login ───────────────────────────────────────────────────────────────────
export async function loginController(
    request: FastifyRequest<{ Body: { email: string } }>,
    reply: FastifyReply
) {
    const { email } = request.body;

    if (!email) {
        return reply.status(400).send({ error: 'Email is required' });
    }

    try {
        const user = await prisma.user.findUnique({
            where: { email },
            select: { id: true, email: true, name: true },
        });

        if (!user) {
            return reply.status(404).send({ error: 'No account found. Please sign up first.' });
        }

        return reply.send({ message: 'Login successful!', user });
    } catch (error) {
        request.log.error(error);
        return reply.status(500).send({ error: 'Login failed. Please try again.' });
    }
}
