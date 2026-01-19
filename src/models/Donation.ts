import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IDonation extends Document {
    donor: mongoose.Types.ObjectId;
    amount: number;
    status: 'PENDING' | 'SUCCESS' | 'FAILED';
    providerOrderId?: string;
    paymentId?: string;
    createdAt: Date;
}

const DonationSchema: Schema<IDonation> = new Schema(
    {
        donor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        amount: {
            type: Number,
            required: [true, 'Please provide donation amount'],
            min: [1, 'Donation amount must be at least 1'],
        },
        status: {
            type: String,
            enum: ['PENDING', 'SUCCESS', 'FAILED'],
            default: 'PENDING',
        },
        providerOrderId: {
            type: String,
        },
        paymentId: {
            type: String,
        },
    },
    { timestamps: true }
);

const Donation: Model<IDonation> =
    mongoose.models.Donation || mongoose.model<IDonation>('Donation', DonationSchema);

export default Donation;
