'use client';

import { useEffect, useState } from 'react';

export default function AdminDashboard() {
    const [stats, setStats] = useState({
        totalUsers: 0,
        totalDonationsCount: 0,
        totalDonationAmount: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/admin/stats')
            .then((res) => res.json())
            .then((data) => {
                if (data) setStats(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                minHeight: '60vh',
                fontSize: '1.2rem',
                color: 'var(--text-muted)'
            }}>
                <div className="loading-spinner"></div>
                Loading dashboard...
            </div>
        );
    }

    return (
        <div className="dashboard-container">
            {/* Header Section */}
            <div className="dashboard-header">
                <div>
                    <h1 className="dashboard-title">Dashboard Overview</h1>
                    <p className="dashboard-subtitle">Welcome back! Here's what's happening with your NGO platform.</p>
                </div>
                <div className="dashboard-date">
                    {new Date().toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                    })}
                </div>
            </div>

            {/* Stats Grid */}
            <div className="stats-grid">
                {/* Card 1 - Total Users */}
                <div className="stat-card stat-card-users">
                    <div className="stat-icon-wrapper stat-icon-users">
                        <svg className="stat-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">Total Registered Users</span>
                        <p className="stat-value">{stats.totalUsers.toLocaleString()}</p>
                        <div className="stat-trend stat-trend-up">
                            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                            </svg>
                            <span>Growing community</span>
                        </div>
                    </div>
                </div>

                {/* Card 2 - Donations Count */}
                <div className="stat-card stat-card-donations">
                    <div className="stat-icon-wrapper stat-icon-donations">
                        <svg className="stat-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">Donations Received</span>
                        <p className="stat-value">{stats.totalDonationsCount.toLocaleString()}</p>
                        <div className="stat-trend stat-trend-up">
                            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                            </svg>
                            <span>Impact increasing</span>
                        </div>
                    </div>
                </div>

                {/* Card 3 - Total Funds */}
                <div className="stat-card stat-card-funds">
                    <div className="stat-icon-wrapper stat-icon-funds">
                        <svg className="stat-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">Total Funds Raised</span>
                        <p className="stat-value stat-value-money">${stats.totalDonationAmount.toLocaleString()}</p>
                        <div className="stat-trend stat-trend-up">
                            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                            </svg>
                            <span>Revenue growing</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Actions Section */}
            <div className="quick-actions-section">
                <h2 className="section-title">Quick Actions</h2>
                <div className="quick-actions-grid">
                    <a href="/admin/users" className="quick-action-card quick-action-users-bg">
                        <div className="quick-action-icon-white">
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                        </div>
                        <div className="quick-action-content">
                            <h3>Manage Users</h3>
                            <p>View and manage all registered users</p>
                        </div>
                        <svg className="quick-action-arrow-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </a>

                    <a href="/admin/donations" className="quick-action-card quick-action-donations-bg">
                        <div className="quick-action-icon-white">
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                            </svg>
                        </div>
                        <div className="quick-action-content">
                            <h3>Donation Records</h3>
                            <p>Track all donation transactions</p>
                        </div>
                        <svg className="quick-action-arrow-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </a>
                </div>
            </div>

            <style jsx>{`
                .dashboard-container {
                    animation: fadeInUp 0.6s ease-out;
                }

                .dashboard-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    margin-bottom: 2.5rem;
                    padding-bottom: 1.5rem;
                    border-bottom: 2px solid rgba(5, 150, 105, 0.1);
                }

                .dashboard-title {
                    font-size: 2.5rem;
                    font-weight: 800;
                    background: linear-gradient(135deg, #059669 0%, #10b981 50%, #34d399 100%);
                    -webkit-background-clip: text;
                    background-clip: text;
                    -webkit-text-fill-color: transparent;
                    margin-bottom: 0.5rem;
                    letter-spacing: -0.02em;
                }

                .dashboard-subtitle {
                    color: var(--text-muted);
                    font-size: 1rem;
                    font-weight: 500;
                }

                .dashboard-date {
                    background: linear-gradient(135deg, rgba(5, 150, 105, 0.1), rgba(16, 185, 129, 0.1));
                    padding: 0.75rem 1.5rem;
                    border-radius: 12px;
                    font-size: 0.9rem;
                    font-weight: 600;
                    color: var(--primary);
                    border: 1px solid rgba(5, 150, 105, 0.2);
                }

                .stats-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 2rem;
                    margin-bottom: 3rem;
                }

                .stat-card {
                    position: relative;
                    background: linear-gradient(135deg, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.7));
                    backdrop-filter: blur(10px);
                    border-radius: 20px;
                    padding: 2rem;
                    border: 1px solid rgba(255, 255, 255, 0.3);
                    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                    overflow: hidden;
                }

                .stat-card::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    height: 4px;
                    background: linear-gradient(90deg, var(--gradient-start), var(--gradient-end));
                    opacity: 0;
                    transition: opacity 0.3s ease;
                }

                .stat-card:hover {
                    transform: translateY(-8px);
                    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);
                }

                .stat-card:hover::before {
                    opacity: 1;
                }

                .stat-card-users {
                    --gradient-start: #3b82f6;
                    --gradient-end: #8b5cf6;
                }

                .stat-card-donations {
                    --gradient-start: #ec4899;
                    --gradient-end: #f43f5e;
                }

                .stat-card-funds {
                    --gradient-start: #10b981;
                    --gradient-end: #059669;
                }

                .stat-icon-wrapper {
                    width: 64px;
                    height: 64px;
                    border-radius: 16px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    margin-bottom: 1.5rem;
                    transition: transform 0.3s ease;
                }

                .stat-card:hover .stat-icon-wrapper {
                    transform: scale(1.1) rotate(5deg);
                }

                .stat-icon-users {
                    background: linear-gradient(135deg, #3b82f6, #8b5cf6);
                    box-shadow: 0 8px 24px rgba(59, 130, 246, 0.3);
                }

                .stat-icon-donations {
                    background: linear-gradient(135deg, #ec4899, #f43f5e);
                    box-shadow: 0 8px 24px rgba(236, 72, 153, 0.3);
                }

                .stat-icon-funds {
                    background: linear-gradient(135deg, #10b981, #059669);
                    box-shadow: 0 8px 24px rgba(16, 185, 129, 0.3);
                }

                .stat-icon {
                    width: 32px;
                    height: 32px;
                    color: white;
                }

                .stat-content {
                    display: flex;
                    flex-direction: column;
                    gap: 0.5rem;
                }

                .stat-label {
                    font-size: 0.875rem;
                    font-weight: 600;
                    color: var(--text-muted);
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                }

                .stat-value {
                    font-size: 3rem;
                    font-weight: 800;
                    color: var(--text-main);
                    line-height: 1;
                    letter-spacing: -0.02em;
                }

                .stat-value-money {
                    background: linear-gradient(135deg, #10b981, #059669);
                    -webkit-background-clip: text;
                    background-clip: text;
                    -webkit-text-fill-color: transparent;
                }

                .stat-trend {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    font-size: 0.875rem;
                    font-weight: 600;
                    margin-top: 0.5rem;
                }

                .stat-trend-up {
                    color: #10b981;
                }

                .stat-trend svg {
                    width: 16px;
                    height: 16px;
                }

                .quick-actions-section {
                    margin-top: 3rem;
                }

                .section-title {
                    font-size: 1.75rem;
                    font-weight: 700;
                    color: var(--text-main);
                    margin-bottom: 1.5rem;
                }

                .quick-actions-grid {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 2rem;
                }

                .quick-action-card {
                    display: flex;
                    align-items: center;
                    gap: 1.5rem;
                    background: white;
                    padding: 2rem;
                    border-radius: 16px;
                    border: 2px solid var(--border);
                    transition: all 0.3s ease;
                    cursor: pointer;
                    position: relative;
                    overflow: hidden;
                }

                .quick-action-card:hover {
                    transform: translateY(-8px);
                    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
                    border-color: transparent;
                }

                .quick-action-users-bg {
                    background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
                    border-color: transparent;
                    color: white;
                }

                .quick-action-users-bg:hover {
                    box-shadow: 0 20px 40px rgba(59, 130, 246, 0.4);
                }

                .quick-action-donations-bg {
                    background: linear-gradient(135deg, #ec4899 0%, #f43f5e 100%);
                    border-color: transparent;
                    color: white;
                }

                .quick-action-donations-bg:hover {
                    box-shadow: 0 20px 40px rgba(236, 72, 153, 0.4);
                }

                .quick-action-users-bg h3,
                .quick-action-users-bg p,
                .quick-action-donations-bg h3,
                .quick-action-donations-bg p {
                    color: white;
                }

                .quick-action-content {
                    flex: 1;
                    position: relative;
                    z-index: 1;
                }

                .quick-action-arrow {
                    color: var(--text-muted);
                    transition: all 0.3s ease;
                    flex-shrink: 0;
                    position: relative;
                    z-index: 1;
                }

                .quick-action-arrow-white {
                    color: rgba(255, 255, 255, 0.8);
                    transition: all 0.3s ease;
                    flex-shrink: 0;
                    position: relative;
                    z-index: 1;
                }

                .quick-action-card:hover .quick-action-arrow {
                    color: var(--primary);
                    transform: translateX(4px);
                }

                .quick-action-card:hover .quick-action-arrow-white {
                    color: white;
                    transform: translateX(4px);
                }

                .quick-action-icon {
                    width: 56px;
                    height: 56px;
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                    position: relative;
                    z-index: 1;
                }

                .quick-action-icon-white {
                    width: 56px;
                    height: 56px;
                    border-radius: 12px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    flex-shrink: 0;
                    transition: transform 0.3s ease;
                    background: rgba(255, 255, 255, 0.2);
                    backdrop-filter: blur(10px);
                    position: relative;
                    z-index: 1;
                }

                .quick-action-card:hover .quick-action-icon,
                .quick-action-card:hover .quick-action-icon-white {
                    transform: scale(1.1) rotate(5deg);
                }

                .quick-action-icon svg,
                .quick-action-icon-white svg {
                    width: 28px;
                    height: 28px;
                    color: white;
                }

                .quick-action-icon-users {
                    background: linear-gradient(135deg, #3b82f6, #8b5cf6);
                }

                .quick-action-icon-donations {
                    background: linear-gradient(135deg, #ec4899, #f43f5e);
                }

                .quick-action-card h3 {
                    font-size: 1.125rem;
                    font-weight: 700;
                    color: var(--text-main);
                    margin-bottom: 0.25rem;
                }

                .quick-action-card p {
                    font-size: 0.875rem;
                    color: var(--text-muted);
                }

                .loading-spinner {
                    width: 40px;
                    height: 40px;
                    border: 4px solid rgba(5, 150, 105, 0.1);
                    border-top-color: var(--primary);
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                    margin-right: 1rem;
                }

                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes spin {
                    to {
                        transform: rotate(360deg);
                    }
                }
            `}</style>
        </div>
    );
}
