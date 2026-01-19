import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IUser extends Document {
    name: string;
    email: string;
    password?: string;
    phone?: string;
    address?: string;
    role: 'USER' | 'ADMIN' | 'NGO_ADMIN';
    createdAt: Date;
    updatedAt: Date;
}

const UserSchema: Schema<IUser> = new Schema(
    {
        name: {
            type: String,
            required: [true, 'Please provide a name'],
            maxlength: [60, 'Name cannot be more than 60 characters'],
        },
        email: {
            type: String,
            required: [true, 'Please provide an email'],
            unique: true,
            match: [
                /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
                'Please provide a valid email',
            ],
        },
        password: {
            type: String,
            // Password is not required if using OAuth in future, but mandatory for credentials
            required: false,
        },
        phone: {
            type: String,
            maxlength: [15, 'Phone number cannot be longer than 15 characters'],
        },
        address: {
            type: String,
        },
        role: {
            type: String,
            enum: ['USER', 'ADMIN', 'NGO_ADMIN'],
            default: 'USER',
        },
    },
    { timestamps: true }
);

// Prevent overwriting model if already compiled
const User: Model<IUser> =
    mongoose.models.User || mongoose.model<IUser>('User', UserSchema);

export default User;
