import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import Donation from '@/models/Donation';

export async function GET() {
    try {
        const session = await getServerSession(authOptions);

        if (!session || (session.user.role !== 'ADMIN' && session.user.role !== 'NGO_ADMIN')) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        await dbConnect();

        // Aggregation
        const totalUsers = await User.countDocuments({ role: 'USER' });
        const totalDonationsCount = await Donation.countDocuments({ status: 'SUCCESS' });

        // Sum total successful donations
        const totalAmountResult = await Donation.aggregate([
            { $match: { status: 'SUCCESS' } },
            { $group: { _id: null, total: { $sum: '$amount' } } }
        ]);
        const totalDonationAmount = totalAmountResult.length > 0 ? totalAmountResult[0].total : 0;

        return NextResponse.json({
            totalUsers,
            totalDonationsCount,
            totalDonationAmount
        });
    } catch (error) {
        console.error('Error fetching admin stats:', error);
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}
