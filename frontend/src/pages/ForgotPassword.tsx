// import { useState } from 'react';
// import { useNavigate, Link } from 'react-router-dom';

// const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8001';

// const ForgotPassword = () => {
//     const navigate = useNavigate();

//     const [email, setEmail] = useState('');
//     const [loading, setLoading] = useState(false);
//     const [error, setError] = useState('');
//     const [message, setMessage] = useState('');

//     const handleSubmit = async () => {
//         if (!email.trim()) {
//             setError('Please enter your email address.');
//             return;
//         }

//         setLoading(true);
//         setError('');
//         setMessage('');

//         try {
//             const response = await fetch(`${API_URL}/api/auth/forgot-password`, {
//                 method: 'POST',
//                 headers: { 'Content-Type': 'application/json' },
//                 body: JSON.stringify({ email: email.trim() })
//             });

//             const data = await response.json();

//             if (!response.ok) {
//                 throw new Error(data.detail || 'Unable to process your request.');
//             }

//             alert('OTP has been successfully sent to your registered email address!');

//             navigate('/verify-reset-otp', {
//                 state: { email: email.trim() }
//             });

//         } catch (err: any) {
//             setError(err.message || 'Something went wrong. Please try again.');
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div className="auth-container">
//             <div className="auth-box">
//                 <h1>Forgot Password</h1>

//                 <p style={{
//                     color: 'rgba(255,255,255,0.7)',
//                     textAlign: 'center',
//                     lineHeight: '1.6',
//                     marginBottom: '30px'
//                 }}>
//                     Enter your registered email address. We will send you
//                     an OTP to reset your password.
//                 </p>

//                 {error && <div className="error-message">{error}</div>}

//                 {message && <p>{message}</p>}

//                 <div className="input-label">Email Address</div>

//                 <input
//                     type="email"
//                     placeholder="Enter your registered email"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                 />

//                 <button
//                     className="create-btn"
//                     onClick={handleSubmit}
//                     disabled={loading}
//                 >
//                     {loading ? 'Sending OTP...' : 'Send OTP'}
//                 </button>

//                 <p style={{ textAlign: 'center', marginTop: '20px' }}>
//                     <Link to="/login" style={{ color: '#00bfff' }}>
//                         Back to Login
//                     </Link>
//                 </p>
//             </div>
//         </div>
//     );
// };

// export default ForgotPassword;





import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8001';

const ForgotPassword = () => {
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');

    
    
    const handleSubmit = async () => {
        if (!email.trim()) {
            setError('Please enter your email address.');
            return;
        }

        setError('');
        setMessage('');

        try {
            // First check whether the email is registered
            const checkResponse = await fetch(
                `${API_URL}/api/auth/check-email`,
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email: email.trim() })
                }
            );

            const checkData = await checkResponse.json();

            if (!checkResponse.ok || !checkData.registered) {
                setError(
                    'Please Sign Up first. This email address is not registered.'
                );
                return;
            }

            // Show loading only after email registration is confirmed
            setLoading(true);

            const response = await fetch(
                `${API_URL}/api/auth/forgot-password`,
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email: email.trim() })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.detail || 'Unable to process your request.');
            }

            toast.success('OTP has been successfully sent to your registered email address!');

            navigate('/verify-reset-otp', {
                state: { email: email.trim() }
            });

            } catch (err: any) {
                setError(err.message || 'Something went wrong. Please try again.');
            } finally {
                setLoading(false);
            }
        };



    return (
        <div className="auth-container">
            <div className="auth-box">
                <h1>Forgot Password</h1>

                <p style={{
                    color: 'rgba(255,255,255,0.7)',
                    textAlign: 'center',
                    lineHeight: '1.6',
                    marginBottom: '30px'
                }}>
                    Enter your registered email address. We will send you
                    an OTP to reset your password.
                </p>

                {error && <div className="error-message">{error}</div>}

                {message && <p>{message}</p>}

                <div className="input-label">Email Address</div>

                <input
                    type="email"
                    placeholder="Enter your registered email"
                    value={email}
                    onChange={(e) => {
                        setEmail(e.target.value);
                        setError('');
                    }}
                />

                <button
                    className="create-btn"
                    onClick={handleSubmit}
                    disabled={loading}
                >
                    {loading ? 'Sending OTP...' : 'Send OTP'}
                </button>

                <p style={{ textAlign: 'center', marginTop: '20px' }}>
                    <Link to="/login" style={{ color: '#00bfff' }}>
                        Back to Login
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default ForgotPassword;
