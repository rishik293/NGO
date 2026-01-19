'use client';

import { useEffect, useState } from 'react';

interface Donation {
    _id: string;
    amount: number;
    status: 'PENDING' | 'SUCCESS' | 'FAILED';
    createdAt: string;
}

export default function HistoryPage() {
    const [donations, setDonations] = useState<Donation[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/donations')
            .then((res) => res.json())
            .then((data) => {
                if (data.donations) setDonations(data.donations);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    if (loading) return <div>Loading history...</div>;

    return (
        <div className="animate-fade-in">
            <h1 className="mb-6" style={{ fontSize: '1.8rem' }}>Donation History</h1>

            <div className="card">
                {donations.length === 0 ? (
                    <p className="text-muted">No donations found.</p>
                ) : (
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid var(--border)', textAlign: 'left' }}>
                                <th style={{ padding: '0.75rem 0' }}>Date</th>
                                <th style={{ padding: '0.75rem 0' }}>Amount</th>
                                <th style={{ padding: '0.75rem 0' }}>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {donations.map((donation) => (
                                <tr key={donation._id} style={{ borderBottom: '1px solid var(--border)' }}>
                                    <td style={{ padding: '1rem 0', color: 'var(--text-muted)' }}>
                                        {new Date(donation.createdAt).toLocaleDateString()}
                                    </td>
                                    <td style={{ padding: '1rem 0', fontWeight: 600 }}>
                                        ${donation.amount}
                                    </td>
                                    <td style={{ padding: '1rem 0' }}>
                                        <span style={{
                                            padding: '0.25rem 0.75rem',
                                            borderRadius: '999px',
                                            fontSize: '0.875rem',
                                            fontWeight: 600,
                                            background:
                                                donation.status === 'SUCCESS' ? 'rgba(34, 197, 94, 0.1)' :
                                                    donation.status === 'FAILED' ? 'rgba(239, 68, 68, 0.1)' :
                                                        'rgba(99, 102, 241, 0.1)',
                                            color:
                                                donation.status === 'SUCCESS' ? '#22c55e' :
                                                    donation.status === 'FAILED' ? '#ef4444' :
                                                        'var(--primary)',
                                        }}>
                                            {donation.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}
