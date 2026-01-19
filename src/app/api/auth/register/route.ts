import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import bcrypt from 'bcryptjs';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { name, email, password, role, adminSecret } = body;

        if (!name || !email || !password) {
            return NextResponse.json(
                { message: 'Please provide all required fields' },
                { status: 400 }
            );
        }

        await dbConnect();

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return NextResponse.json(
                { message: 'User already exists' },
                { status: 400 }
            );
        }

        // Determine Role
        let finalRole = 'USER';
        if (role === 'ADMIN') {
            const secretKey = process.env.ADMIN_SECRET_KEY;
            if (!secretKey) {
                console.error('ADMIN_SECRET_KEY not set in env');
                return NextResponse.json({ message: 'Server configuration error' }, { status: 500 });
            }
            if (adminSecret === secretKey) {
                finalRole = 'ADMIN';
            } else {
                return NextResponse.json({ message: 'Invalid Admin Secret Key' }, { status: 403 });
            }
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role: finalRole,
        });

        return NextResponse.json(
            { message: 'User registered successfully', user: { id: user._id, name: user.name, email: user.email, role: user.role } },
            { status: 201 }
        );
    } catch (error) {
        console.error('Registration error:', error);
        return NextResponse.json(
            { message: 'Internal server error', error: (error as Error).message },
            { status: 500 }
        );
    }
}
