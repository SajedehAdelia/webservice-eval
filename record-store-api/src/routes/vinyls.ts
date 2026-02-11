import { Hono } from 'hono';
import Vinyl from '../models/Vinyl';
import Group from '../models/Group';
import { authMiddleware } from '../middleware/auth';

const vinyls = new Hono();

// Public: List all vinyls with search filters
vinyls.get('/', async (c) => {
    try {
        const { price, group, genre } = c.req.query();
        const query: any = {};

        if (price) {
            query.price = { $lte: Number(price) };
        }

        if (group || genre) {
            const groupQuery: any = {};
            if (group) groupQuery.name = new RegExp(group, 'i');
            if (genre) groupQuery.genre = new RegExp(genre, 'i');

            const groups = await Group.find(groupQuery).select('_id');
            const groupIds = groups.map((g: any) => g._id);
            query.artist = { $in: groupIds };
        }

        const allVinyls = await Vinyl.find(query).populate('artist');
        return c.json(allVinyls);
    } catch (err) {
        return c.json({ error: 'Failed to fetch vinyls' }, 500);
    }
});

// Public: Get a single vinyl
vinyls.get('/:id', async (c) => {
    try {
        const vinyl = await Vinyl.findById(c.req.param('id')).populate('artist');
        if (!vinyl) return c.json({ error: 'Vinyl not found' }, 404);
        return c.json(vinyl);
    } catch (err) {
        return c.json({ error: 'Invalid ID format' }, 400);
    }
});

// Protected: Create Vinyl (Gérant only)
vinyls.post('/', authMiddleware(['gerant']), async (c) => {
    try {
        const body = await c.req.json();
        const newVinyl = await Vinyl.create(body);
        return c.json(newVinyl, 201);
    } catch (err) {
        return c.json({ error: 'Failed to create vinyl', details: err }, 400);
    }
});

// Protected: Update Vinyl (Gérant & Disquaire)
vinyls.put('/:id', authMiddleware(['gerant', 'disquaire']), async (c) => {
    try {
        const body = await c.req.json();
        const updatedVinyl = await Vinyl.findByIdAndUpdate(c.req.param('id'), body, { new: true });
        if (!updatedVinyl) return c.json({ error: 'Vinyl not found' }, 404);
        return c.json(updatedVinyl);
    } catch (err) {
        return c.json({ error: 'Failed to update vinyl' }, 400);
    }
});

// Add to your vinylRoutes file
vinyls.patch('/:id/stock', authMiddleware(['gerant', 'disquaire']), async (c) => {
    const { stock } = await c.req.json();
    if (typeof stock !== 'number' || stock < 0) {
        return c.json({ error: 'Invalid stock value' }, 400); // Validation constraint
    }
    const updated = await Vinyl.findByIdAndUpdate(c.req.param('id'), { stock }, { new: true });
    return c.json(updated);
});

// Protected: Delete Vinyl (Gérant only)
vinyls.delete('/:id', authMiddleware(['gerant']), async (c) => {
    try {
        const deletedVinyl = await Vinyl.findByIdAndDelete(c.req.param('id'));
        if (!deletedVinyl) return c.json({ error: 'Vinyl not found' }, 404);
        return c.json({ message: 'Vinyl deleted successfully' });
    } catch (err) {
        return c.json({ error: 'Failed to delete vinyl' }, 500);
    }
});

export { vinyls as vinylRoutes };
