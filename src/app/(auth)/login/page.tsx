'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
    const router = useRouter();
    const [loginType, setLoginType] = useState<'user' | 'admin'>('user');
    const [data, setData] = useState({
        email: '',
        password: '',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await signIn('credentials', {
                email: data.email,
                password: data.password,
                loginType, // Pass logic type to backend
                redirect: false,
            });

            if (res?.error) {
                setError('Invalid credentials');
                setLoading(false);
            } else {
                // Middleware will handle redirection based on role
                router.push('/dashboard');
            }
        } catch (err) {
            console.error(err);
            setError('Something went wrong. Please try again.');
            setLoading(false);
        }
    };

    return (
        <div className="auth-card animate-fade-in">
            <div className="text-center mb-6">
                <h1 className="gradient-text" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Welcome to Our NGO</h1>
                <p className="text-muted" style={{ color: 'var(--text-muted)' }}>Sign in to make a difference</p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem', background: '#f3f4f6', padding: '0.25rem', borderRadius: '0.5rem' }}>
                <button
                    type="button"
                    onClick={() => setLoginType('user')}
                    style={{
                        flex: 1,
                        padding: '0.5rem',
                        borderRadius: '0.375rem',
                        border: 'none',
                        background: loginType === 'user' ? 'white' : 'transparent',
                        boxShadow: loginType === 'user' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                        fontWeight: loginType === 'user' ? 600 : 400,
                        color: loginType === 'user' ? 'var(--primary)' : 'var(--text-muted)',
                        cursor: 'pointer',
                        transition: 'all 0.2s'
                    }}
                >
                    Donors
                </button>
                <button
                    type="button"
                    onClick={() => setLoginType('admin')}
                    style={{
                        flex: 1,
                        padding: '0.5rem',
                        borderRadius: '0.375rem',
                        border: 'none',
                        background: loginType === 'admin' ? 'white' : 'transparent',
                        boxShadow: loginType === 'admin' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                        fontWeight: loginType === 'admin' ? 600 : 400,
                        color: loginType === 'admin' ? 'var(--primary)' : 'var(--text-muted)',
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
                    <label className="label" htmlFor="email">Email Address</label>
                    <input
                        id="email"
                        type="email"
                        value={data.email}
                        onChange={(e) => setData({ ...data, email: e.target.value })}
                        className="input"
                        placeholder={loginType === 'admin' ? "admin@example.com" : "you@example.com"}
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

                <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-primary btn-full"
                    style={{ marginTop: '0.5rem' }}
                >
                    {loading ? 'Signing in...' : (loginType === 'admin' ? 'Login as Admin' : 'Sign In')}
                </button>
            </form>


            <div className="text-center mt-4">
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    Don't have an account?{' '}
                    <Link href={loginType === 'admin' ? "/register?type=admin" : "/register"} style={{ color: 'var(--primary)', fontWeight: 600 }}>
                        Create one
                    </Link>
                </p>
            </div>
        </div>
    );
}
