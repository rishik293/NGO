'use client';

import { useEffect, useState } from 'react';

interface Donation {
    _id: string;
    amount: number;
    status: 'PENDING' | 'SUCCESS' | 'FAILED';
    createdAt: string;
    donor: {
        name: string;
        email: string;
    };
    providerOrderId?: string;
    paymentId?: string;
}

export default function AdminDonationsPage() {
    const [donations, setDonations] = useState<Donation[]>([]);
    const [loading, setLoading] = useState(true);

    const [filters, setFilters] = useState({
        minAmount: '',
        maxAmount: '',
        startDate: '',
        endDate: '',
    });

    const fetchDonations = () => {
        setLoading(true);
        const params = new URLSearchParams();
        if (filters.minAmount) params.append('minAmount', filters.minAmount);
        if (filters.maxAmount) params.append('maxAmount', filters.maxAmount);
        if (filters.startDate) params.append('startDate', filters.startDate);
        if (filters.endDate) params.append('endDate', filters.endDate);

        fetch(`/api/admin/donations?${params.toString()}`)
            .then((res) => res.json())
            .then((data) => {
                if (data.donations) setDonations(data.donations);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchDonations();
    }, []);

    const handleFilterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    const handleApplyFilters = (e: React.FormEvent) => {
        e.preventDefault();
        fetchDonations();
    };

    const handleClearFilters = () => {
        setFilters({
            minAmount: '',
            maxAmount: '',
            startDate: '',
            endDate: '',
        });
        // We need to trigger fetch after state update, but state update is async.
        // Simplest way is to manually call fetch with empty params or use effect dependency (but that might over-fetch).
        // Let's just call fetch manually with empty params for now.
        setLoading(true);
        fetch('/api/admin/donations')
            .then((res) => res.json())
            .then((data) => {
                if (data.donations) setDonations(data.donations);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    };

    return (
        <div className="animate-fade-in">
            <h1 className="mb-6" style={{ fontSize: '1.8rem' }}>Donation Management</h1>

            {/* Filters */}
            <div className="card mb-6">
                <form onSubmit={handleApplyFilters} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'end' }}>
                    <div>
                        <label className="label" style={{ marginBottom: '0.25rem', fontSize: '0.85rem' }}>Min Amount</label>
                        <input
                            type="number"
                            name="minAmount"
                            value={filters.minAmount}
                            onChange={handleFilterChange}
                            className="input"
                            style={{ padding: '0.5rem' }}
                            placeholder="0"
                        />
                    </div>
                    <div>
                        <label className="label" style={{ marginBottom: '0.25rem', fontSize: '0.85rem' }}>Max Amount</label>
                        <input
                            type="number"
                            name="maxAmount"
                            value={filters.maxAmount}
                            onChange={handleFilterChange}
                            className="input"
                            style={{ padding: '0.5rem' }}
                            placeholder="10000"
                        />
                    </div>
                    <div>
                        <label className="label" style={{ marginBottom: '0.25rem', fontSize: '0.85rem' }}>Start Date</label>
                        <input
                            type="date"
                            name="startDate"
                            value={filters.startDate}
                            onChange={handleFilterChange}
                            className="input"
                            style={{ padding: '0.5rem' }}
                        />
                    </div>
                    <div>
                        <label className="label" style={{ marginBottom: '0.25rem', fontSize: '0.85rem' }}>End Date</label>
                        <input
                            type="date"
                            name="endDate"
                            value={filters.endDate}
                            onChange={handleFilterChange}
                            className="input"
                            style={{ padding: '0.5rem' }}
                        />
                    </div>
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button type="submit" className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
                            Apply
                        </button>
                        <button type="button" onClick={handleClearFilters} className="btn btn-outline" style={{ padding: '0.5rem 1rem' }}>
                            Clear
                        </button>
                    </div>
                </form>
            </div>

            <div className="card">
                {donations.length === 0 ? (
                    <p className="text-muted">No donations found matching criteria.</p>
                ) : (
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '700px' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--border)', textAlign: 'left' }}>
                                    <th style={{ padding: '0.75rem 0.5rem' }}>Donor</th>
                                    <th style={{ padding: '0.75rem 0.5rem' }}>Amount</th>
                                    <th style={{ padding: '0.75rem 0.5rem' }}>Status</th>
                                    <th style={{ padding: '0.75rem 0.5rem' }}>Date</th>
                                    <th style={{ padding: '0.75rem 0.5rem' }}>Transaction ID</th>
                                </tr>
                            </thead>
                            <tbody>
                                {donations.map((donation) => (
                                    <tr key={donation._id} style={{ borderBottom: '1px solid var(--border)' }}>
                                        <td style={{ padding: '1rem 0.5rem' }}>
                                            <div style={{ fontWeight: 600 }}>{donation.donor ? donation.donor.name : 'Unknown'}</div>
                                            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{donation.donor ? donation.donor.email : ''}</div>
                                        </td>
                                        <td style={{ padding: '1rem 0.5rem', fontWeight: 600 }}>
                                            ${donation.amount}
                                        </td>
                                        <td style={{ padding: '1rem 0.5rem' }}>
                                            <span style={{
                                                padding: '0.2rem 0.6rem',
                                                borderRadius: '4px',
                                                fontSize: '0.8rem',
                                                background:
                                                    donation.status === 'SUCCESS' ? '#dcfce7' :
                                                        donation.status === 'FAILED' ? '#fee2e2' :
                                                            '#eef2ff',
                                                color:
                                                    donation.status === 'SUCCESS' ? '#166534' :
                                                        donation.status === 'FAILED' ? '#991b1b' :
                                                            '#374151',
                                            }}>
                                                {donation.status}
                                            </span>
                                        </td>
                                        <td style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)' }}>
                                            {new Date(donation.createdAt).toLocaleString()}
                                        </td>
                                        <td style={{ padding: '1rem 0.5rem', fontFamily: 'monospace', fontSize: '0.85rem' }}>
                                            <div title="Order ID">{donation.providerOrderId || '-'}</div>
                                            {donation.paymentId && (
                                                <div title="Payment ID" style={{ color: '#059669', fontSize: '0.75rem' }}>
                                                    {donation.paymentId}
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
