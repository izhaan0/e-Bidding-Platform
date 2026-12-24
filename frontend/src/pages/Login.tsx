// import { useState } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';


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
//               login(email, data.full_name, data.is_admin);
              
//               if (data.is_admin) {
//                   alert('Welcome Admin!');
//                   navigate('/admin');
//               } else {
//                   alert('Login successful!');
//                   navigate('/user');   // i have to make changes in the same    
//               }
//           } else {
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
        }else {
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
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
        />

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
