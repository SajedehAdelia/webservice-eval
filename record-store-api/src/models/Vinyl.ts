import mongoose, { Schema, Document } from 'mongoose';

export interface IVinyl extends Document {
    title: string;
    artist: mongoose.Types.ObjectId; // Reference to Group
    year: number;
    price: number;
    condition: 'neuf' | 'bon' | 'usé';
    description?: string;
    stock: number;
}

const VinylSchema: Schema = new Schema({
    title: { type: String, required: true },
    artist: { type: mongoose.Schema.Types.ObjectId, ref: 'Group', required: true },
    year: { type: Number, required: true, min: 0 },
    price: { type: Number, required: true, min: 0 },
    condition: {
        type: String,
        enum: ['neuf', 'bon', 'usé'],
        required: true
    },
    description: { type: String },
    stock: { type: Number, default: 1 },
}, { timestamps: true });

export default mongoose.model<IVinyl>('Vinyl', VinylSchema);
