// import { useState } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';
// import { toast } from 'react-toastify';

// const Login = () => {
//   const navigate = useNavigate();
//   const { login } = useAuth();
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   // Add this constant at the top
//   const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8001';
//   const REQUEST_TIMEOUT = 30000; // 30 seconds

//   // Add timeout wrapper
//   const fetchWithTimeout = (url: string, options: RequestInit, timeout: number) => {
//       return Promise.race([
//           fetch(url, options),
//           new Promise((_, reject) => 
//               setTimeout(() => reject(new Error('Request timeout')), timeout)
//           )
//       ]);
//   };

//   // Update handleLogin function
//   const handleLogin = async () => {
//       if (!email) {
//           setError('Please enter email address');
//           return;
//       }
      
//       if (!password) {
//           setError('Please enter password');
//           return;
//       }

//       setLoading(true);
//       setError('');

//       try {
//           const response = await fetchWithTimeout(
//               `${API_URL}/api/auth/login`,
//               {
//                   method: 'POST',
//                   headers: { 'Content-Type': 'application/json' },
//                   body: JSON.stringify({ email: email, password: password })
//               },
//               REQUEST_TIMEOUT
//           ) as Response;

//           const data = await response.json();

//           if (response.ok && data.success) {
//             login(email, data.full_name, data.is_admin);
            
//             if (data.is_admin) {
//                 toast.success('Welcome Admin!');
//                 navigate('/admin');
//             } else {
//                 toast.success('Login successful!');
//                 navigate('/user');
//             }
//         }else {
//               setError(data.detail || 'Invalid email or password');
//           }
//       } catch (err: any) {
//           if (err.message === 'Request timeout') {
//               setError('Request timeout. Please check your connection and try again.');
//           } else if (err.message === 'Failed to fetch') {
//               setError('Cannot connect to server. Please check if the backend is running.');
//           } else {
//               setError('Network error. Please try again.');
//           }
//           console.error('Login error:', err);
//       } finally {
//           setLoading(false);
//       }
//   };

//   return (
//     <div className="auth-container">
//       <div className="auth-box">
//         <h1>Login</h1>
        
//         {error && <div className="error-message">{error}</div>}
        
//         <div className="input-label">Email Address</div>
//         <input
//           type="email"
//           placeholder="Enter Email Address"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
//         />

//         <div className="input-label">Password</div>
//         <input
//           type="password"
//           placeholder="Enter Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
//         />

//         <button className="create-btn" onClick={handleLogin} disabled={loading}>
//           {loading ? 'Verifying...' : 'Verify and Login'}
//         </button>

//         <p style={{ textAlign: 'center', marginTop: '20px', color: 'rgba(255,255,255,0.7)' }}>
//         Don't have an account?{' '}
//             <Link to="/signup" style={{ color: '#00bfff' }}>
//                 Sign Up
//             </Link>
//         </p>

//         <p style={{ textAlign: 'center', marginTop: '20px', color: 'rgba(255,255,255,0.7)' }}>
//             <Link to="/forgot-password" style={{ color: '#00bfff' }}>
//                 Forgot Password?
//             </Link>
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Login;








import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false); // 👈 added
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Add this constant at the top
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8001';
  const REQUEST_TIMEOUT = 30000; // 30 seconds

  // Add timeout wrapper
  const fetchWithTimeout = (url: string, options: RequestInit, timeout: number) => {
    return Promise.race([
      fetch(url, options),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Request timeout')), timeout)
      )
    ]);
  };

  // Update handleLogin function
  const handleLogin = async () => {
    if (!email) {
      setError('Please enter email address');
      return;
    }

    if (!password) {
      setError('Please enter password');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetchWithTimeout(
        `${API_URL}/api/auth/login`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: email, password: password })
        },
        REQUEST_TIMEOUT
      ) as Response;

      const data = await response.json();

      if (response.ok && data.success) {
        login(email, data.full_name, data.is_admin);

        if (data.is_admin) {
          toast.success('Welcome Admin!');
          navigate('/admin');
        } else {
          toast.success('Login successful!');
          navigate('/user');
        }
      } else {
        setError(data.detail || 'Invalid email or password');
      }
    } catch (err: any) {
      if (err.message === 'Request timeout') {
        setError('Request timeout. Please check your connection and try again.');
      } else if (err.message === 'Failed to fetch') {
        setError('Cannot connect to server. Please check if the backend is running.');
      } else {
        setError('Network error. Please try again.');
      }
      console.error('Login error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h1>Login</h1>

        {error && <div className="error-message">{error}</div>}

        <div className="input-label">Email Address</div>
        <input
          type="email"
          placeholder="Enter Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
        />

                <div className="input-label">Password</div>
        <div className="password-input-wrapper">
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
          />
          <button
            type="button"
            className="password-toggle-btn"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            title={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? (
              // Eye-off SVG
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
                <line x1="1" y1="1" x2="23" y2="23" />
              </svg>
            ) : (
              // Eye SVG
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
          </button>
        </div>

        <button className="create-btn" onClick={handleLogin} disabled={loading}>
          {loading ? 'Verifying...' : 'Verify and Login'}
        </button>

        <p style={{ textAlign: 'center', marginTop: '20px', color: 'rgba(255,255,255,0.7)' }}>
          Don't have an account?{' '}
          <Link to="/signup" style={{ color: '#00bfff' }}>
            Sign Up
          </Link>
        </p>

        <p style={{ textAlign: 'center', marginTop: '20px', color: 'rgba(255,255,255,0.7)' }}>
          <Link to="/forgot-password" style={{ color: '#00bfff' }}>
            Forgot Password?
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
