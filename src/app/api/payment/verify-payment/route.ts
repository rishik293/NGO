import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Donation from '@/models/Donation';
import crypto from 'crypto';

export async function POST(req: Request) {
    try {
        const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = await req.json();

        const sign = razorpay_order_id + '|' + razorpay_payment_id;
        const expectedSign = crypto
            .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET!)
            .update(sign.toString())
            .digest('hex');

        await dbConnect();

        if (razorpay_signature === expectedSign) {
            // Signature valid, update donation to SUCCESS
            await Donation.findOneAndUpdate(
                { providerOrderId: razorpay_order_id },
                {
                    status: 'SUCCESS',
                    paymentId: razorpay_payment_id,
                }
            );

            return NextResponse.json({ message: 'Payment verified successfully' });
        } else {
            // Signature invalid, mark as FAILED
            await Donation.findOneAndUpdate(
                { providerOrderId: razorpay_order_id },
                { status: 'FAILED' }
            );

            return NextResponse.json({ message: 'Invalid signature' }, { status: 400 });
        }
    } catch (error) {
        console.error('Error verifying payment:', error);
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}
