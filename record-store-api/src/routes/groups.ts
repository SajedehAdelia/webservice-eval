import { Hono } from 'hono';
import Group from '../models/Group';
import Vinyl from '../models/Vinyl';
import { authMiddleware } from '../middleware/auth';

const groups = new Hono();

// List all groups
groups.get('/', async (c) => {
    try {
        const allGroups = await Group.find();
        return c.json(allGroups);
    } catch (err) {
        return c.json({ error: 'Failed to fetch groups' }, 500);
    }
});

// Get a single group
groups.get('/:id', async (c) => {
    try {
        const group = await Group.findById(c.req.param('id'));
        if (!group) return c.json({ error: 'Group not found' }, 404);
        return c.json(group);
    } catch (err) {
        return c.json({ error: 'Invalid ID format' }, 400);
    }
});

groups.get('/:id/vinyls', async (c) => {
    try {
        const isNewOnly = c.req.query('condition') === 'neuf';
        const query: any = { artist: c.req.param('id') };

        if (isNewOnly) query.condition = 'neuf'; // Target constraint 

        const vinyls = await Vinyl.find(query);
        return c.json(vinyls);
    } catch (err) {
        return c.json({ error: 'Failed to fetch' }, 500);
    }
});

// Create a group (Protected: Only Gérant)
groups.post('/', authMiddleware(['gerant']), async (c) => {
    try {
        const body = await c.req.json();
        const newGroup = await Group.create(body);
        return c.json(newGroup, 201);
    } catch (err) {
        return c.json({ error: 'Failed to create group', details: err }, 400);
    }
});

// Update a group (Gérant & Disquaire)
groups.put('/:id', authMiddleware(['gerant', 'disquaire']), async (c) => {
    try {
        const body = await c.req.json();
        const updatedGroup = await Group.findByIdAndUpdate(c.req.param('id'), body, { new: true });
        if (!updatedGroup) return c.json({ error: 'Group not found' }, 404);
        return c.json(updatedGroup);
    } catch (err) {
        return c.json({ error: 'Failed to update group' }, 400);
    }
});

// Delete a group (Protected: Only Gérant)
groups.delete('/:id', authMiddleware(['gerant']), async (c) => {
    try {
        const deletedGroup = await Group.findByIdAndDelete(c.req.param('id'));
        if (!deletedGroup) return c.json({ error: 'Group not found' }, 404);
        return c.json({ message: 'Group deleted successfully' });
    } catch (err) {
        return c.json({ error: 'Failed to delete group' }, 500);
    }
});

export { groups as groupRoutes };
