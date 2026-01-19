import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import dbConnect from '@/lib/db';
import Donation from '@/models/Donation';
import User from '@/models/User'; // Ensure User model registered

export async function GET(req: Request) {
    try {
        const session = await getServerSession(authOptions);

        if (!session || (session.user.role !== 'ADMIN' && session.user.role !== 'NGO_ADMIN')) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        await dbConnect();

        const { searchParams } = new URL(req.url);
        const minAmount = searchParams.get('minAmount');
        const maxAmount = searchParams.get('maxAmount');
        const startDate = searchParams.get('startDate');
        const endDate = searchParams.get('endDate');

        const query: any = {};

        if (minAmount) {
            query.amount = { ...query.amount, $gte: Number(minAmount) };
        }
        if (maxAmount) {
            query.amount = { ...query.amount, $lte: Number(maxAmount) };
        }
        if (startDate) {
            query.createdAt = { ...query.createdAt, $gte: new Date(startDate) };
        }
        if (endDate) {
            // Set endDate to end of day to include the full day
            const endOfDay = new Date(endDate);
            endOfDay.setHours(23, 59, 59, 999);
            query.createdAt = { ...query.createdAt, $lte: endOfDay };
        }

        // Fetch donations with applied filters
        const donations = await Donation.find(query)
            .populate('donor', 'name email')
            .sort({ createdAt: -1 });

        return NextResponse.json({ donations });
    } catch (error) {
        console.error('Error fetching admin donations:', error);
        return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
    }
}
