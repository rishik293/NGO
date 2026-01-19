'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Script from 'next/script';

declare global {
    interface Window {
        Razorpay: any;
    }
}

export default function DonatePage() {
    const router = useRouter();
    const [amount, setAmount] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const handlePayment = async () => {
        if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
            setMessage('Please enter a valid amount.');
            return;
        }

        setLoading(true);
        setMessage('');

        try {
            // 1. Create Order
            const res = await fetch('/api/payment/create-order', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ amount: Number(amount) }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || 'Failed to create order');
            }

            // 2. Initialize Razorpay
            const options = {
                key: data.keyId,
                amount: data.amount,
                currency: data.currency,
                name: 'NGO Foundation',
                description: 'Donation',
                order_id: data.orderId,
                handler: async function (response: any) {
                    // 3. Verify Payment
                    try {
                        const verifyRes = await fetch('/api/payment/verify-payment', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                                razorpay_order_id: response.razorpay_order_id,
                                razorpay_payment_id: response.razorpay_payment_id,
                                razorpay_signature: response.razorpay_signature,
                            }),
                        });

                        const verifyData = await verifyRes.json();

                        if (verifyRes.ok) {
                            router.push('/history'); // Redirect to history on success
                        } else {
                            setMessage('Payment verification failed: ' + verifyData.message);
                        }
                    } catch (error) {
                        setMessage('Payment verification failed');
                    }
                },
                prefill: {
                    name: 'User', // Could fetch from session
                    email: 'user@example.com',
                },
                theme: {
                    color: '#6366f1',
                },
                modal: {
                    ondismiss: async function () {
                        try {
                            await fetch('/api/payment/fail-order', {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({ orderId: data.orderId }),
                            });
                            setMessage('Payment Cancelled');
                        } catch (error) {
                            console.error('Error marking as failed:', error);
                        }
                    },
                },
            };

            const rzp1 = new window.Razorpay(options);
            rzp1.on('payment.failed', function (response: any) {
                setMessage('Payment Failed: ' + response.error.description);
            });
            rzp1.open();

        } catch (err: any) {
            setMessage(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-card animate-fade-in">
            <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />

            <h1 className="text-center mb-6 gradient-text" style={{ fontSize: '2rem' }}>Make a Donation</h1>

            <div className="input-group">
                <label className="label">Amount (INR)</label>
                <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="input"
                    placeholder="Enter amount (e.g., 100)"
                    min="1"
                />
            </div>

            {message && (
                <div style={{
                    padding: '1rem',
                    borderRadius: '0.5rem',
                    marginBottom: '1rem',
                    background: message.includes('Failed') ? '#fef2f2' : '#f0fdf4',
                    color: message.includes('Failed') ? '#ef4444' : '#22c55e'
                }}>
                    {message}
                </div>
            )}

            <button
                onClick={handlePayment}
                disabled={loading}
                className="btn btn-primary btn-full"
                style={{ marginTop: '1rem' }}
            >
                {loading ? 'Processing...' : 'Pay with Razorpay'}
            </button>
        </div>
    );
}
