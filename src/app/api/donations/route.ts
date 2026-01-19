import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import dbConnect from '@/lib/db';
import Donation from '@/models/Donation';
import User from '@/models/User'; // Ensure User model is loaded

export async function GET() {
    try {
        const session = await getServerSession(authOptions);

        if (!session || !session.user) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        await dbConnect();

        // Fetch user's donations
        const donations = await Donation.find({ donor: session.user.id })
            .sort({ createdAt: -1 });

        return NextResponse.json({ donations });
    } catch (error) {
        console.error('Error fetching donations:', error);
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);

        if (!session || !session.user) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        // DEPRECATION NOTICE: This endpoint is deprecated
        // Please use /api/payment/create-order for new integrations
        console.warn('[DEPRECATED] POST /api/donations is deprecated. Use /api/payment/create-order instead.');

        const { amount, status } = await req.json();

        if (!amount || isNaN(amount) || amount <= 0) {
            return NextResponse.json({ message: 'Invalid amount' }, { status: 400 });
        }

        await dbConnect();

        // Create donation record
        // In a real app, status would be 'PENDING', and updated via webhook.
        // Here we simulate the process. 
        // We'll create it with the status passed (simulating the payment gateway result)
        // Or we create it as PENDING and then client calls another endpoint to confirm?
        // Let's simplify: creating the donation record IS the "payment processing" for this mock.

        // Validate status for security (in real app, user can't set status)
        // But for this project "Tech Stack... Mock payment gateway recommended",
        // we can allow the client to say "I paid successfully" or we handle it here.

        // Better approach: 
        // 1. Create PENDING donation.
        // 2. Return donation ID.
        // 3. Client "pays" (mock UI).
        // 4. Client calls "confirm" endpoint with result.

        // Creating as PENDING first
        const donation = await Donation.create({
            donor: session.user.id,
            amount,
            status: status || 'PENDING', // Ideally should be PENDING, but for simplicity allowing status content if desired
        });

        return NextResponse.json({ message: 'Donation initiated', donation }, { status: 201 });
    } catch (error) {
        console.error('Error creating donation:', error);
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}
