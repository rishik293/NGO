'use client';

import { useEffect, useState } from 'react';

interface User {
    _id: string;
    name: string;
    email: string;
    role: string;
    createdAt: string;
}

export default function AdminUsersPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');

    const fetchUsers = (query = '') => {
        setLoading(true);
        fetch(`/api/admin/users${query ? `?q=${query}` : ''}`)
            .then((res) => res.json())
            .then((data) => {
                if (data.users) setUsers(data.users);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        fetchUsers(search);
    };

    const downloadCSV = () => {
        const headers = ['ID,Name,Email,Role,Joined Date'];
        const rows = users.map(u =>
            `${u._id},"${u.name}","${u.email}",${u.role},${new Date(u.createdAt).toISOString()}`
        );
        const csvContent = "data:text/csv;charset=utf-8," + [headers, ...rows].join('\n');
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "users_export.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h1 style={{ fontSize: '1.8rem' }}>User Management</h1>
                <button onClick={downloadCSV} className="btn btn-outline" style={{ fontSize: '0.9rem' }}>
                    Export CSV
                </button>
            </div>

            <div className="card mb-6">
                <form onSubmit={handleSearch} style={{ display: 'flex', gap: '1rem' }}>
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by name or email..."
                        className="input"
                        style={{ flex: 1 }}
                    />
                    <button type="submit" className="btn btn-primary" style={{ whiteSpace: 'nowrap' }}>
                        Search
                    </button>
                </form>
            </div>

            <div className="card">
                {loading ? (
                    <div>Loading users...</div>
                ) : (
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
                            <thead>
                                <tr style={{ borderBottom: '1px solid var(--border)', textAlign: 'left' }}>
                                    <th style={{ padding: '0.75rem 0.5rem' }}>Name</th>
                                    <th style={{ padding: '0.75rem 0.5rem' }}>Email</th>
                                    <th style={{ padding: '0.75rem 0.5rem' }}>Role</th>
                                    <th style={{ padding: '0.75rem 0.5rem' }}>Joined</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user) => (
                                    <tr key={user._id} style={{ borderBottom: '1px solid var(--border)' }}>
                                        <td style={{ padding: '1rem 0.5rem', fontWeight: 600 }}>{user.name}</td>
                                        <td style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)' }}>{user.email}</td>
                                        <td style={{ padding: '1rem 0.5rem' }}>
                                            <span style={{
                                                padding: '0.2rem 0.6rem',
                                                borderRadius: '4px',
                                                fontSize: '0.8rem',
                                                background: user.role === 'ADMIN' ? '#eef2ff' : '#f3f4f6',
                                                color: user.role === 'ADMIN' ? 'var(--primary)' : '#374151'
                                            }}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)' }}>
                                            {new Date(user.createdAt).toLocaleDateString()}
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
