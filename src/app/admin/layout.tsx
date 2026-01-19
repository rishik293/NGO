'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { signOut, useSession, SessionProvider } from 'next-auth/react';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <SessionProvider refetchInterval={0} refetchOnWindowFocus={false}>
            <AdminLayoutContent>{children}</AdminLayoutContent>
        </SessionProvider>
    );
}

function AdminLayoutContent({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const { data: session } = useSession();

    const navItems = [
        {
            label: 'Overview',
            href: '/admin/dashboard',
            icon: (
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
            )
        },
        {
            label: 'Manage Users',
            href: '/admin/users',
            icon: (
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
            )
        },
        {
            label: 'Donation Records',
            href: '/admin/donations',
            icon: (
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
            )
        },
    ];

    return (
        <div style={{ display: 'flex', minHeight: '100vh', flexDirection: 'column' }}>
            <div style={{ display: 'flex', flex: 1 }}>
                {/* Sidebar */}
                <aside style={{
                    width: '280px',
                    background: 'linear-gradient(180deg, #0f172a 0%, #1e293b 100%)',
                    color: 'white',
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '2rem 1.5rem',
                    boxShadow: '4px 0 24px rgba(0, 0, 0, 0.1)',
                    position: 'relative',
                    overflow: 'hidden'
                }}>
                    {/* Decorative gradient overlay */}
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: '200px',
                        background: 'radial-gradient(circle at top left, rgba(5, 150, 105, 0.15), transparent)',
                        pointerEvents: 'none'
                    }}></div>

                    <div style={{ marginBottom: '3rem', position: 'relative', zIndex: 1 }}>
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            marginBottom: '0.75rem'
                        }}>
                            <div style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '12px',
                                background: 'linear-gradient(135deg, #059669, #10b981)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                boxShadow: '0 8px 16px rgba(5, 150, 105, 0.3)'
                            }}>
                                <svg fill="none" stroke="white" viewBox="0 0 24 24" width="28" height="28">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                </svg>
                            </div>
                            <div>
                                <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'white', margin: 0 }}>Admin</h2>
                                <p style={{ fontSize: '0.75rem', opacity: 0.7, margin: 0 }}>Portal</p>
                            </div>
                        </div>
                        <p style={{ fontSize: '0.8rem', opacity: 0.6, marginTop: '0.5rem' }}>NGO Donation System</p>
                    </div>

                    <nav style={{ flex: 1, position: 'relative', zIndex: 1 }}>
                        <ul style={{ listStyle: 'none' }}>
                            {navItems.map((item) => {
                                const isActive = pathname === item.href;
                                return (
                                    <li key={item.href} style={{ marginBottom: '0.5rem' }}>
                                        <Link
                                            href={item.href}
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '0.75rem',
                                                padding: '0.875rem 1rem',
                                                borderRadius: '12px',
                                                color: isActive ? 'white' : 'rgba(255,255,255,0.7)',
                                                background: isActive
                                                    ? 'linear-gradient(135deg, #059669, #10b981)'
                                                    : 'transparent',
                                                fontWeight: isActive ? 600 : 500,
                                                fontSize: '0.95rem',
                                                transition: 'all 0.2s ease',
                                                boxShadow: isActive ? '0 4px 12px rgba(5, 150, 105, 0.3)' : 'none',
                                                position: 'relative'
                                            }}
                                        >
                                            {item.icon}
                                            <span>{item.label}</span>
                                            {isActive && (
                                                <div style={{
                                                    position: 'absolute',
                                                    right: '1rem',
                                                    width: '6px',
                                                    height: '6px',
                                                    borderRadius: '50%',
                                                    background: 'white',
                                                    boxShadow: '0 0 8px rgba(255, 255, 255, 0.8)'
                                                }}></div>
                                            )}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>

                    <div style={{
                        borderTop: '1px solid rgba(255,255,255,0.1)',
                        paddingTop: '1.5rem',
                        position: 'relative',
                        zIndex: 1
                    }}>
                        <div style={{
                            background: 'rgba(255, 255, 255, 0.05)',
                            borderRadius: '12px',
                            padding: '1rem',
                            marginBottom: '1rem',
                            border: '1px solid rgba(255, 255, 255, 0.1)'
                        }}>
                            <p style={{ fontSize: '0.75rem', opacity: 0.6, marginBottom: '0.5rem' }}>Logged in as</p>
                            <p style={{ fontSize: '0.9rem', fontWeight: 600, margin: 0 }}>
                                {session?.user?.name || 'Admin User'}
                            </p>
                        </div>
                        <button
                            onClick={() => signOut({ callbackUrl: '/login' })}
                            className="btn btn-full"
                            style={{
                                background: 'rgba(239, 68, 68, 0.15)',
                                color: '#fca5a5',
                                border: '1px solid rgba(239, 68, 68, 0.3)',
                                fontWeight: 600,
                                transition: 'all 0.2s ease'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = 'rgba(239, 68, 68, 0.25)';
                                e.currentTarget.style.borderColor = 'rgba(239, 68, 68, 0.5)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = 'rgba(239, 68, 68, 0.15)';
                                e.currentTarget.style.borderColor = 'rgba(239, 68, 68, 0.3)';
                            }}
                        >
                            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="18" height="18" style={{ marginRight: '0.5rem' }}>
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                            </svg>
                            Sign Out
                        </button>
                    </div>
                </aside>

                {/* Main Content */}
                <main style={{
                    flex: 1,
                    padding: '2.5rem',
                    background: 'linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)',
                    overflowY: 'auto',
                    minHeight: '100vh'
                }}>
                    <div className="container">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
