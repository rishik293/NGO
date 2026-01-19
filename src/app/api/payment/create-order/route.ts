import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import dbConnect from '@/lib/db';
import Donation from '@/models/Donation';
import Razorpay from 'razorpay';

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID!,
    key_secret: process.env.RAZORPAY_KEY_SECRET!,
});

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session?.user) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        const { amount } = await req.json();

        if (!amount || isNaN(amount) || amount <= 0) {
            return NextResponse.json({ message: 'Invalid amount' }, { status: 400 });
        }

        await dbConnect();

        // Create Razorpay Order
        const options = {
            amount: Math.round(amount * 100), // amount in the smallest currency unit (paise)
            currency: 'INR',
            receipt: `receipt_${Date.now()}`,
        };

        const order = await razorpay.orders.create(options);

        // Create Pending Donation Record
        const donation = await Donation.create({
            donor: session.user.id,
            amount: amount,
            status: 'PENDING',
            providerOrderId: order.id,
        });

        return NextResponse.json({
            orderId: order.id,
            currency: order.currency,
            amount: order.amount,
            keyId: process.env.RAZORPAY_KEY_ID,
            donationId: donation._id,
        });
    } catch (error) {
        console.error('Error creating order:', error);
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}
