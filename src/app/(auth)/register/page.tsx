'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { signIn } from 'next-auth/react';

export default function RegisterPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [registrationType, setRegistrationType] = useState<'user' | 'admin'>('user');

    useEffect(() => {
        const type = searchParams.get('type');
        if (type === 'admin') {
            setRegistrationType('admin');
        }
    }, [searchParams]);

    const [data, setData] = useState({
        name: '',
        email: '',
        password: '',
        adminSecret: '',
    });

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const isAdmin = registrationType === 'admin';
            const payload = { ...data, role: isAdmin ? 'ADMIN' : 'USER' };
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(payload),
            });

            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.message || 'Registration failed');
            }

            // Automatically sign in
            const signInRes = await signIn('credentials', {
                email: data.email,
                password: data.password,
                loginType: isAdmin ? 'admin' : 'user', // Hint for correct redirect
                redirect: false,
            });

            if (signInRes?.error) {
                setError('Registration successful, but auto-login failed. Please login manually.');
                setLoading(false);
            } else {
                router.push(isAdmin ? '/admin/dashboard' : '/dashboard');
            }
        } catch (err: any) {
            setError(err.message);
            setLoading(false);
        }
    };

    return (
        <div className="auth-card animate-fade-in">
            <div className="text-center mb-6">
                <h1 className="gradient-text" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Join the Cause</h1>
                <p className="text-muted" style={{ color: 'var(--text-muted)' }}>Create an account to start your journey</p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem', background: '#f3f4f6', padding: '0.25rem', borderRadius: '0.5rem' }}>
                <button
                    type="button"
                    onClick={() => setRegistrationType('user')}
                    style={{
                        flex: 1,
                        padding: '0.5rem',
                        borderRadius: '0.375rem',
                        border: 'none',
                        background: registrationType === 'user' ? 'white' : 'transparent',
                        boxShadow: registrationType === 'user' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                        fontWeight: registrationType === 'user' ? 600 : 400,
                        color: registrationType === 'user' ? 'var(--primary)' : 'var(--text-muted)',
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                    }}
                >
                    Donors
                </button>
                <button
                    type="button"
                    onClick={() => setRegistrationType('admin')}
                    style={{
                        flex: 1,
                        padding: '0.5rem',
                        borderRadius: '0.375rem',
                        border: 'none',
                        background: registrationType === 'admin' ? 'white' : 'transparent',
                        boxShadow: registrationType === 'admin' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                        fontWeight: registrationType === 'admin' ? 600 : 400,
                        color: registrationType === 'admin' ? 'var(--primary)' : 'var(--text-muted)',
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                    }}
                >
                    Admin
                </button>
            </div>

            {error && (
                <div style={{ background: '#fef2f2', color: '#ef4444', padding: '0.75rem', borderRadius: '0.5rem', marginBottom: '1.5rem', fontSize: '0.9rem', border: '1px solid #fecaca' }}>
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <label className="label" htmlFor="name">Full Name</label>
                    <input
                        id="name"
                        type="text"
                        value={data.name}
                        onChange={(e) => setData({ ...data, name: e.target.value })}
                        className="input"
                        placeholder="John Doe"
                        required
                    />
                </div>

                <div className="input-group">
                    <label className="label" htmlFor="email">Email Address</label>
                    <input
                        id="email"
                        type="email"
                        value={data.email}
                        onChange={(e) => setData({ ...data, email: e.target.value })}
                        className="input"
                        placeholder={registrationType === 'admin' ? "admin@example.com" : "you@example.com"}
                        required
                    />
                </div>

                <div className="input-group">
                    <label className="label" htmlFor="password">Password</label>
                    <input
                        id="password"
                        type="password"
                        value={data.password}
                        onChange={(e) => setData({ ...data, password: e.target.value })}
                        className="input"
                        placeholder="••••••••"
                        required
                    />
                </div>

                {registrationType === 'admin' && (
                    <div className="input-group animate-fade-in" style={{ animationDuration: '0.3s' }}>
                        <label className="label" htmlFor="adminSecret" style={{ color: '#b91c1c' }}>Admin Secret Key</label>
                        <input
                            id="adminSecret"
                            type="password"
                            value={data.adminSecret}
                            onChange={(e) => setData({ ...data, adminSecret: e.target.value })}
                            className="input"
                            placeholder="Enter secret key"
                            required
                            style={{ borderColor: '#fca5a5' }}
                        />
                    </div>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-primary btn-full"
                    style={{ marginTop: '0.5rem' }}
                >
                    {loading ? 'Creating Account...' : (registrationType === 'admin' ? 'Register Admin' : 'Create Account')}
                </button>
            </form>

            <div className="text-center mt-4">
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    Already have an account?{' '}
                    <Link href={registrationType === 'admin' ? "/login?type=admin" : "/login"} style={{ color: 'var(--primary)', fontWeight: 600 }}>
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
}
