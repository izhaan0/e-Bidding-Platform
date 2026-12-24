
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8001';

const ResetPassword = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const resetToken = location.state?.resetToken || '';

    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleResetPassword = async () => {
        if (!resetToken) {
            setError('Your reset session is missing or expired. Please start again.');
            return;
        }

        if (newPassword.length < 8) {
            setError('Password must contain at least 8 characters.');
            return;
        }

        if (newPassword !== confirmPassword) {
            setError('New password and confirm password do not match.');
            return;
        }

        setLoading(true);
        setError('');

        try{
            const response = await fetch(`${API_URL}/api/auth/reset-password`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    reset_token: resetToken,
                    new_password: newPassword
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || 'Password reset failed.');
            }

            toast.success('Your password has been reset successfully. Please login.'); 

            navigate('/login', { replace: true });

        } catch (err: any) {
            setError(err.message || 'Unable to reset password.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-box">
                <h1>Create New Password</h1>

                <p style={{ color: 'rgba(255,255,255,0.7)', textAlign: 'center' }}>
                    Enter your new password and confirm it below.
                </p>

                {error && <div className="error-message">{error}</div>}

                <div className="input-label">New Password</div>

                <input
                    type="password"
                    placeholder="Enter new password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                />

                <div className="input-label">Confirm New Password</div>

                <input
                    type="password"
                    placeholder="Confirm new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                />

                <button
                    className="create-btn"
                    onClick={handleResetPassword}
                    disabled={loading}
                >
                    {loading ? 'Updating Password...' : 'Reset Password'}
                </button>
            </div>
        </div>
    );
};

export default ResetPassword;
