import mongoose, { Schema, Document } from 'mongoose';

export interface IGroup extends Document {
    name: string;
    members: string[];
    formedYear: number;
    active: boolean;
    genre: string;
}

const GroupSchema: Schema = new Schema({
    name: { type: String, required: true, unique: true },
    members: [{ type: String }],
    formedYear: { type: Number },
    active: { type: Boolean, default: true },
    genre: { type: String, required: true },
}, { timestamps: true });

export default mongoose.model<IGroup>('Group', GroupSchema);
