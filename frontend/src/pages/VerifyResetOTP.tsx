
import { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8001';

const VerifyResetOTP = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const email = location.state?.email || '';

    const [otp, setOtp] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleVerify = async () => {
        if (!email) {
            setError('Email information is missing. Please start again.');
            return;
        }

        if (!/^\d{6}$/.test(otp)) {
            setError('Please enter a valid 6-digit OTP.');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const response = await fetch(`${API_URL}/api/auth/verify-reset-otp`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, otp })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || 'OTP verification failed.');
            }


            toast.success('OTP verified successfully! You can now reset your password.');

            navigate('/reset-password', {
                state: { resetToken: data.reset_token }
            });

        } catch (err: any) {
            setError(err.message || 'Unable to verify OTP.');
            toast.error(err.message || 'Unable to verify OTP.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-box">
                <h1>Verify OTP</h1>

                <p style={{ color: 'rgba(255,255,255,0.7)', textAlign: 'center' }}>
                    Enter the 6-digit OTP sent to your registered email address.
                </p>

                {error && <div className="error-message">{error}</div>}

                <div className="input-label">Enter OTP</div>

                <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    placeholder="Enter 6-digit OTP"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                />

                <button
                    className="create-btn"
                    onClick={handleVerify}
                    disabled={loading}
                >
                    {loading ? 'Verifying...' : 'Verify OTP'}
                </button>

                <p style={{ textAlign: 'center', marginTop: '20px' }}>
                    <Link to="/forgot-password" style={{ color: '#00bfff' }}>
                        Start Again
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default VerifyResetOTP;
