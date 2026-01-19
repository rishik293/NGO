import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import dbConnect from '@/lib/db';
import Donation from '@/models/Donation';

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        const { orderId } = await req.json();

        if (!orderId) {
            return NextResponse.json({ message: 'Order ID is required' }, { status: 400 });
        }

        await dbConnect();

        // Find the donation with this order ID
        const donation = await Donation.findOne({ providerOrderId: orderId });

        if (!donation) {
            return NextResponse.json({ message: 'Donation not found' }, { status: 404 });
        }

        // Only update if currently PENDING
        if (donation.status === 'PENDING') {
            donation.status = 'FAILED';
            await donation.save();
            return NextResponse.json({ message: 'Donation marked as failed', donation });
        } else {
            return NextResponse.json({ message: 'Donation status already updated', status: donation.status });
        }

    } catch (error) {
        console.error('Error failing order:', error);
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}
