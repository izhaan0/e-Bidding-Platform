
// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';

// const Signup = () => {
//   const navigate = useNavigate();
//   const { login } = useAuth(); // Add this
//   const [fullName, setFullName] = useState('');
//   const [email, setEmail] = useState('');
//   const [otp, setOtp] = useState('');
//   const [step, setStep] = useState(1);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   const handleSendOTP = async () => {
//     if (!fullName || !email) {
//       setError('Please fill all fields');
//       return;
//     }

//     setLoading(true);
//     setError('');

//     try {
//       const response = await fetch('http://localhost:8000/api/auth/send-otp', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ full_name: fullName, email: email })
//       });

//       const data = await response.json();

//       if (response.ok) {
//         setStep(2);
//         alert('OTP sent to your email!');
//       } else {
//         setError(data.detail || 'Failed to send OTP');
//       }
//     } catch (err) {
//       setError('Network error. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleVerifyOTP = async () => {
//     if (!otp) {
//       setError('Please enter OTP');
//       return;
//     }

//     setLoading(true);
//     setError('');

//     try {
//       const response = await fetch('http://localhost:8000/api/auth/verify-otp', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ email: email, otp: otp })
//       });

//       const data = await response.json();

//       if (response.ok) {
//         // Auto-login the user
//         login(email, fullName);
//         alert('Account created successfully!');
//         navigate('/user-account');
//       } else {
//         setError(data.detail || 'Invalid OTP');
//       }
//     } catch (err) {
//       setError('Network error. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="auth-container">
//       <div className="auth-box">
//         <h1>Sign Up</h1>
//         {error && <div className="error-message">{error}</div>}
        
//         {step === 1 ? (
//           <>
//             <div className="input-label">Full Name</div>
//             <input
//               type="text"
//               placeholder="Enter Full Name"
//               value={fullName}
//               onChange={(e) => setFullName(e.target.value)}
//             />
            
//             <div className="input-label">Email</div>
//             <input
//               type="email"
//               placeholder="Enter Email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//             />
            
//             <button 
//               className="create-btn" 
//               onClick={handleSendOTP}
//               disabled={loading}
//             >
//               {loading ? 'Sending...' : 'Get OTP'}
//             </button>
//           </>
//         ) : (
//           <>
//             <div className="input-label">Check Your Email for OTP</div>
//             <input
//               type="text"
//               placeholder="Enter OTP"
//               value={otp}
//               onChange={(e) => setOtp(e.target.value)}
//             />
            
//             <button 
//               className="create-btn" 
//               onClick={handleVerifyOTP}
//               disabled={loading}
//             >
//               {loading ? 'Verifying...' : 'Create Account'}
//             </button>
            
//             <button 
//               className="back-btn" 
//               onClick={() => {
//                 setStep(1);
//                 setError('');
//                 setOtp('');
//               }}
//             >
//               ← Back to Sign Up
//             </button>
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Signup;


// ----------------- x -----------------------


import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
const Signup = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const API_URL = 'http://localhost:8001'; // Change to your backend URL

  const validatePassword = (pwd: string) => {
    const hasCapital = /[A-Z]/.test(pwd);
    const hasNumber = /[0-9]/.test(pwd);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(pwd);
    const isValidLength = pwd.length >= 8;
    
    if (!isValidLength) return 'Password must be at least 8 characters long';
    if (!hasCapital) return 'Password must contain at least one capital letter';
    if (!hasNumber) return 'Password must contain at least one number';
    if (!hasSpecial) return 'Password must contain at least one special character (!@#$%^&* etc.)';
    return null;
  };

  const handleSendOTP = async () => {
    if (!fullName || !email || !password || !confirmPassword) {
      setError('Please fill all fields');
      return;
    }

    const passwordError = validatePassword(password);
    if (passwordError) {
      setError(passwordError);
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_URL}/api/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ full_name: fullName, email: email, password: password })
      });

      const data = await response.json();

      if (response.ok) {
        setStep(2);
        toast.success('OTP sent to your email!');
      } else {
        setError(data.detail || data.message || 'Failed to send OTP');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async () => {
    if (!otp) {
      setError('Please enter OTP');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_URL}/api/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email, otp: otp })
      });

      const data = await response.json();

      if (response.ok) {
        login(email, fullName,  false);
        toast.success('Account created successfully!');
        navigate('/user');
      } else {
        setError(data.detail || 'Invalid OTP');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>Sign Up</h1>
        {error && <div className="error-message">{error}</div>}
        
        {step === 1 ? (
          <>
            <div className="input-label">Full Name</div>
            <input
              type="text"
              placeholder="Enter Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
            
            <div className="input-label">Email</div>
            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            
            <div className="input-label">Password</div>
            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            
            <div className="input-label">Confirm Password</div>
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            
            <div className="password-hint">
              Password must contain: 1 capital letter, 1 number, 1 special character, min 8 chars
            </div>
            
            <button className="create-btn" onClick={handleSendOTP} disabled={loading}>
              {loading ? 'Sending...' : 'Get OTP'}
            </button>
          </>
        ) : (
          <>
            <div className="input-label">Check Your Email for OTP</div>
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />
            
            <button className="create-btn" onClick={handleVerifyOTP} disabled={loading}>
              {loading ? 'Verifying...' : 'Create Account'}
            </button>
            
            <button className="back-btn" onClick={() => setStep(1)}>
              ← Back to Sign Up
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default Signup;