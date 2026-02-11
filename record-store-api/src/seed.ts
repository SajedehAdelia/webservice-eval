import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Group from './models/Group';
import Vinyl from './models/Vinyl';
import { connectDB } from './db';

dotenv.config();

const seedData = async () => {
    try {
        await connectDB();

        console.log('Clearing existing data...');
        await Vinyl.deleteMany({});
        await Group.deleteMany({});

        console.log('Creating Groups...');
        const groups = await Group.create([
            { name: 'The Beatles', members: ['John', 'Paul', 'George', 'Ringo'], formedYear: 1960, active: false, genre: 'Rock' },
            { name: 'Pink Floyd', members: ['Roger', 'David', 'Richard', 'Nick'], formedYear: 1965, active: false, genre: 'Progressive Rock' },
            { name: 'Daft Punk', members: ['Thomas', 'Guy-Manuel'], formedYear: 1993, active: false, genre: 'Electronic' },
            { name: 'Radiohead', members: ['Thom', 'Jonny', 'Colin', 'Ed', 'Phil'], formedYear: 1985, active: true, genre: 'Alternative Rock' },
            { name: 'Led Zeppelin', members: ['Robert', 'Jimmy', 'John Paul', 'John'], formedYear: 1968, active: false, genre: 'Hard Rock' }
        ]);

        console.log('Creating Vinyls...');
        await Vinyl.create([
            { title: 'Abbey Road', artist: groups[0]._id, year: 1969, price: 30, condition: 'neuf', description: 'Classic album', stock: 10 },
            { title: 'The Dark Side of the Moon', artist: groups[1]._id, year: 1973, price: 35, condition: 'bon', description: 'Original pressing', stock: 5 },
            { title: 'Random Access Memories', artist: groups[2]._id, year: 2013, price: 25, condition: 'neuf', description: '180g vinyl', stock: 15 },
            { title: 'OK Computer', artist: groups[3]._id, year: 1997, price: 28, condition: 'usé', description: 'Reissue', stock: 8 },
            { title: 'IV', artist: groups[4]._id, year: 1971, price: 32, condition: 'bon', description: 'Gatefold sleeve', stock: 3 }
        ]);

        console.log('Database seeded successfully!');
        process.exit(0);
    } catch (err) {
        console.error('Error seeding database:', err);
        process.exit(1);
    }
};

seedData();
