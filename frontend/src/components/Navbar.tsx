// import { useState } from 'react';
// import { Link, useNavigate, useLocation } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';

// const Navbar = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const { user, isAuthenticated, isAdmin, logout } = useAuth();
//   const [isLoggingOut, setIsLoggingOut] = useState(false);

//   // Don't show navbar on admin page? Or keep it? Your choice
//   const isAdminPage = location.pathname === '/admin';

//   const handleScroll = (sectionId: string) => {
//     if (location.pathname !== '/') {
//       navigate('/');
//       setTimeout(() => {
//         const section = document.getElementById(sectionId);
//         if (section) {
//           section.scrollIntoView({ behavior: 'smooth' });
//         }
//       }, 200);
//     } else {
//       const section = document.getElementById(sectionId);
//       if (section) {
//         section.scrollIntoView({ behavior: 'smooth' });
//       }
//     }
//   };

//   const handleLogout = async () => {
//     // Start loading state
//     setIsLoggingOut(true);
    
//     // Wait for 2 seconds
//     await new Promise(resolve => setTimeout(resolve, 2000));
    
//     // Perform logout
//     logout();
    
//     // Redirect to home page
//     navigate('/');
    
//     // Reset loading state (though component will unmount/render anyway)
//     setIsLoggingOut(false);
//   };

//   const getDashboardLink = () => {
//     if (isAdmin) return '/admin';
//     return '/user-account';
//   };

//   const getDashboardName = () => {
//     if (isAdmin) return 'Admin Dashboard';
//     return 'My Dashboard';
//   };

//   return (
//     <nav className="navbar">
//       <div className="logo">
//         Delhi Waqf Property e-Bidding Portal
//         <img
//           src="https://emojigraph.org/media/facebook/flag-india_1f1ee-1f1f3.png"
//           className="logo-img"
//           alt="India Flag"
//         />
//       </div>

//       <div className="nav-links">
//         <button className="nav-btn" onClick={() => handleScroll('home')}>
//           Home
//         </button>
//         <button className="nav-btn" onClick={() => handleScroll('about')}>
//           About Us
//         </button>
//         <button className="nav-btn" onClick={() => handleScroll('contact')}>
//           Contact Us
//         </button>

        
//           <>
//             {isAuthenticated ? (
//               <>
//                 <Link to={getDashboardLink()} className="nav-btn user-name-btn">
//                   👤 {user?.fullName?.split(' ')[0] || 'User'} 
//                 </Link>
//                 <button 
//                   onClick={handleLogout} 
//                   className="logout-btn"
//                   disabled={isLoggingOut}
//                 >
//                   {/* {isLoggingOut ? 'Logging out...' : 'Logout'} */}
//                   Logout
//                 </button>
//               </>
//             ) : (
//               <>
//                 <Link to="/login" className="nav-btn">Login</Link>
//                 <Link to="/signup" className="signup-btn">Sign Up</Link>
//                 {/* <Link to="/forgot-password" className="forgot-password-btn">Forgot Password?</Link> */}
//               </>
//             )}
//           </>
        
//       </div>

//       {/* Loading overlay while logging out */}
//       {isLoggingOut && (
//         <div className="logout-overlay">
//           <div className="logout-spinner">
//             <div className="spinner"></div>
//             <p>Logging out...</p>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;





import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  // Don't show navbar on admin page? Or keep it? Your choice
  const isAdminPage = location.pathname === '/admin';

  const handleScroll = (sectionId: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const section = document.getElementById(sectionId);
        if (section) {
          section.scrollIntoView({ behavior: 'smooth' });
        }
      }, 200);
    } else {
      const section = document.getElementById(sectionId);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleLogout = async () => {
    // Start loading state
    setIsLoggingOut(true);
    
    // Wait for 2 seconds
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Perform logout
    logout();
    
    // Redirect to home page
    navigate('/');
    
    // Reset loading state (though component will unmount/render anyway)
    setIsLoggingOut(false);
  };

  const getDashboardLink = () => {
    if (isAdmin) return '/admin';
    return '/user';
  };

  const getDashboardName = () => {
    if (isAdmin) return 'Admin Dashboard';
    return 'My Dashboard';
  };

  return (
    <nav className="navbar">
      <div className="logo">
        Delhi Waqf Property e-Bidding Portal
        <img
          src="https://emojigraph.org/media/facebook/flag-india_1f1ee-1f1f3.png"
          className="logo-img"
          alt="India Flag"
        />
      </div>

      <div className="nav-links">
        <button className="nav-btn" onClick={() => handleScroll('home')}>
          Home
        </button>
        <button className="nav-btn" onClick={() => handleScroll('about')}>
          About Us
        </button>
        <button className="nav-btn" onClick={() => handleScroll('contact')}>
          Contact Us
        </button>

        
          <>
            {isAuthenticated ? (
              <>
                <Link to={getDashboardLink()} className="nav-btn user-name-btn">
                  👤 {user?.fullName?.split(' ')[0] || 'User'} 
                </Link>
                <button 
                  onClick={handleLogout} 
                  className="logout-btn"
                  disabled={isLoggingOut}
                >
                  {/* {isLoggingOut ? 'Logging out...' : 'Logout'} */}
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="nav-btn">Login</Link>
                <Link to="/signup" className="signup-btn">Sign Up</Link>
                {/* <Link to="/forgot-password" className="forgot-password-btn">Forgot Password?</Link> */}
              </>
            )}
          </>
        
      </div>

      {/* Loading overlay while logging out */}
      {isLoggingOut && (
        <div className="logout-overlay">
          <div className="logout-spinner">
            <div className="spinner"></div>
            <p>Logging out...</p>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;