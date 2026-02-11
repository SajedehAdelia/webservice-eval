import { Context, Next } from 'hono';

export const authMiddleware = (allowedRoles: string[]) => async (c: Context, next: Next) => {
    const role = c.req.header('X-Role') || c.req.header('x-user-role') || c.req.header('Authorization');

    if (!role) {
        return c.json({ error: 'Unauthorized: No role provided' }, 401);
    }

    if (!allowedRoles.includes(role)) {
        return c.json({ error: 'Forbidden: Insufficient permissions' }, 403);
    }

    await next();
};
