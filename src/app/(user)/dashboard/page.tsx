'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface UserData {
    name: string;
    email: string;
    role: string;
    phone?: string;
    address?: string;
    createdAt: string;
}

export default function DashboardPage() {
    const [user, setUser] = useState<UserData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/user/me')
            .then((res) => res.json())
            .then((data) => {
                if (data.user) {
                    setUser(data.user);
                }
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

    if (!user) {
        return <div>Error loading profile.</div>;
    }

    return (
        <div className="dashboard-container">
            {/* Header Section */}
            <div className="dashboard-header">
                <div>
                    <h1 className="dashboard-title">My Dashboard</h1>
                    <p className="dashboard-subtitle">Welcome back, {user.name}! Here's your impact overview.</p>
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

            {/* Profile Stats Card */}
            <div className="stats-grid">
                {/* Card 1 - Profile Info */}
                <div className="stat-card stat-card-profile">
                    <div className="stat-icon-wrapper stat-icon-profile">
                        <svg className="stat-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">Your Name</span>
                        <p className="stat-value" style={{ fontSize: '1.75rem' }}>{user.name}</p>
                        <div className="stat-trend stat-trend-neutral">
                            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            <span>{user.email}</span>
                        </div>
                    </div>
                </div>

                {/* Card 2 - Account Type */}
                <div className="stat-card stat-card-role">
                    <div className="stat-icon-wrapper stat-icon-role">
                        <svg className="stat-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">Account Type</span>
                        <p className="stat-value" style={{ fontSize: '1.75rem' }}>{user.role}</p>
                        <div className="stat-trend stat-trend-neutral">
                            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <span>Joined {new Date(user.createdAt).toLocaleDateString()}</span>
                        </div>
                    </div>
                </div>

                {/* Card 3 - Member Status */}
                <div className="stat-card stat-card-status">
                    <div className="stat-icon-wrapper stat-icon-status">
                        <svg className="stat-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                        </svg>
                    </div>
                    <div className="stat-content">
                        <span className="stat-label">Member Status</span>
                        <p className="stat-value" style={{ fontSize: '1.75rem' }}>Active</p>
                        <div className="stat-trend stat-trend-up">
                            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                            </svg>
                            <span>Verified donor</span>
                        </div>
                    </div>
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

                .stat-card-profile {
                    --gradient-start: #3b82f6;
                    --gradient-end: #8b5cf6;
                }

                .stat-card-role {
                    --gradient-start: #ec4899;
                    --gradient-end: #f43f5e;
                }

                .stat-card-status {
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

                .stat-icon-profile {
                    background: linear-gradient(135deg, #3b82f6, #8b5cf6);
                    box-shadow: 0 8px 24px rgba(59, 130, 246, 0.3);
                }

                .stat-icon-role {
                    background: linear-gradient(135deg, #ec4899, #f43f5e);
                    box-shadow: 0 8px 24px rgba(236, 72, 153, 0.3);
                }

                .stat-icon-status {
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

                .stat-trend-neutral {
                    color: var(--text-muted);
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

                .quick-action-donate-bg {
                    background: linear-gradient(135deg, #ec4899 0%, #f43f5e 100%);
                    border-color: transparent;
                    color: white;
                }

                .quick-action-donate-bg:hover {
                    box-shadow: 0 20px 40px rgba(236, 72, 153, 0.4);
                }

                .quick-action-history-bg {
                    background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
                    border-color: transparent;
                    color: white;
                }

                .quick-action-history-bg:hover {
                    box-shadow: 0 20px 40px rgba(59, 130, 246, 0.4);
                }

                .quick-action-donate-bg h3,
                .quick-action-donate-bg p,
                .quick-action-history-bg h3,
                .quick-action-history-bg p {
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
                }

                .quick-action-icon svg,
                .quick-action-icon-white svg {
                    width: 28px;
                    height: 28px;
                    color: white;
                }

                .quick-action-icon-donate {
                    background: linear-gradient(135deg, #ec4899, #f43f5e);
                }

                .quick-action-icon-history {
                    background: linear-gradient(135deg, #3b82f6, #8b5cf6);
                }

                .quick-action-icon-impact {
                    background: linear-gradient(135deg, #f59e0b, #f97316);
                }

                .quick-action-icon-support {
                    background: linear-gradient(135deg, #10b981, #059669);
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
