// import { useState } from 'react';
// import { Link, useNavigate, useLocation } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';
// import { createPortal } from 'react-dom';

// import indianFlag from "../images/indian_flag1.png";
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
//     return '/user';
//   };

//   const getDashboardName = () => {
//     if (isAdmin) return 'Admin Dashboard';
//     return 'My Dashboard';
//   };

//   return (
//   <>
//     <nav className="navbar">
//       <div className="logo">
//         Delhi Waqf Property e-Bidding Portal
//         <img src={indianFlag} className="logo-img" alt="India Flag" />
//       </div>

//       <div className="nav-links">
//         <button className="nav-btn" onClick={() => handleScroll('home')}>Home</button>
//         <button className="nav-btn" onClick={() => handleScroll('about')}>About Us</button>
//         <button className="nav-btn" onClick={() => handleScroll('contact')}>Contact Us</button>

//         {isAuthenticated ? (
//           <>
//             <Link to={getDashboardLink()} className="nav-btn user-name-btn">
//               👤 {user?.fullName?.split(' ')[0] || 'User'}
//             </Link>
//             <button
//               onClick={handleLogout}
//               className="logout-btn"
//               disabled={isLoggingOut}
//             >
//               Logout
//             </button>
//           </>
//         ) : (
//           <>
//             <Link to="/login" className="nav-btn">Login</Link>
//             <Link to="/signup" className="nav-btn signup-btn">Sign Up</Link>
//           </>
//         )}
//       </div>
//     </nav>

//     {/* Portal renders into document.body — escapes navbar stacking context */}
//     {isLoggingOut &&
//       createPortal(
//         <div className="logout-overlay" role="dialog" aria-modal="true" aria-label="Logging out">
//           <div className="logout-spinner">
//             <div className="spinner"></div>
//             <p>Logging out...</p>
//           </div>
//         </div>,
//         document.body
//       )}
//   </>
//   );
// };

// export default Navbar;





import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { createPortal } from 'react-dom';

import indianFlag from '../images/indian_flag1.png';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Don't show navbar on admin page? Or keep it? Your choice
  const isAdminPage = location.pathname === '/admin';

  // Close dropdown on outside click or Escape
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Close dropdown when route changes
  useEffect(() => {
    setDropdownOpen(false);
  }, [location.pathname]);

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
    setDropdownOpen(false);
    setIsLoggingOut(true);

    await new Promise((resolve) => setTimeout(resolve, 2000));

    logout();
    navigate('/');
    setIsLoggingOut(false);
  };

  const handleDeleteAccount = () => {
    setDropdownOpen(false);
    const confirmed = window.confirm(
      'Are you sure you want to delete your account? This action cannot be undone.'
    );
    if (confirmed) {
      // Placeholder for future delete-account API / logic
      // e.g. await deleteAccount(); logout(); navigate('/');
    }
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
    <>
      <nav className="navbar">
        <div className="logo">
          Delhi Waqf Property e-Bidding Portal
          <img src={indianFlag} className="logo-img" alt="India Flag" />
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

          {isAuthenticated ? (
            <div className="user-menu-wrapper" ref={dropdownRef}>
              <button
                type="button"
                className={`nav-btn user-name-btn ${
                  dropdownOpen ? 'is-open' : ''
                }`}
                onClick={() => setDropdownOpen((prev) => !prev)}
                aria-haspopup="menu"
                aria-expanded={dropdownOpen}
              >
                👤 {user?.fullName?.split(' ')[0] || 'User'}
                <span className="dropdown-caret" aria-hidden="true">
                  ▾
                </span>
              </button>

              {dropdownOpen && (
                <div className="user-dropdown" role="menu">
                  {/* Identity header */}
                  <div className="user-dropdown-header">
                    <span className="user-dropdown-name">
                      {user?.fullName || 'User'}
                    </span>
                    <span className="user-dropdown-email">
                      {user?.email || ''}
                    </span>
                  </div>

                  {/* Group 1: Identity & Core Task */}
                  <div className="user-dropdown-group">
                    <Link
                      to={getDashboardLink()}
                      className="user-dropdown-item"
                      role="menuitem"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <span className="dropdown-icon">📊</span>
                      {getDashboardName()}
                    </Link>
                    <Link
                      to="/profile"
                      className="user-dropdown-item"
                      role="menuitem"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <span className="dropdown-icon">👤</span>
                      My Profile
                    </Link>
                    <Link
                      to="/my-bids"
                      className="user-dropdown-item"
                      role="menuitem"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <span className="dropdown-icon">📋</span>
                      My Bids
                    </Link>
                    <Link
                      to="/my-documents"
                      className="user-dropdown-item"
                      role="menuitem"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <span className="dropdown-icon">📄</span>
                      My Documents
                    </Link>
                  </div>

                  <div className="user-dropdown-divider" />

                  {/* Group 2: Engagement & Utility */}
                  <div className="user-dropdown-group">
                    <Link
                      to="/notifications"
                      className="user-dropdown-item"
                      role="menuitem"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <span className="dropdown-icon">🔔</span>
                      Notifications
                    </Link>
                    <Link
                      to="/watchlist"
                      className="user-dropdown-item"
                      role="menuitem"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <span className="dropdown-icon">❤️</span>
                      Saved Properties
                    </Link>
                    <Link
                      to="/settings"
                      className="user-dropdown-item"
                      role="menuitem"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <span className="dropdown-icon">⚙️</span>
                      Settings &amp; Preferences
                    </Link>
                    <Link
                      to="/help"
                      className="user-dropdown-item"
                      role="menuitem"
                      onClick={() => setDropdownOpen(false)}
                    >
                      <span className="dropdown-icon">❓</span>
                      Help &amp; Support
                    </Link>
                  </div>

                  <div className="user-dropdown-divider" />

                  {/* Group 3: Danger Zone */}
                  <div className="user-dropdown-group">
                    <button
                      type="button"
                      className="user-dropdown-item"
                      role="menuitem"
                      onClick={handleLogout}
                      disabled={isLoggingOut}
                    >
                      <span className="dropdown-icon">🚪</span>
                      Logout
                    </button>
                    <button
                      type="button"
                      className="user-dropdown-item danger"
                      role="menuitem"
                      onClick={handleDeleteAccount}
                    >
                      <span className="dropdown-icon">🗑️</span>
                      Delete Account
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/login" className="nav-btn">
                Login
              </Link>
              <Link to="/signup" className="nav-btn signup-btn">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* Portal renders into document.body — escapes navbar stacking context */}
      {isLoggingOut &&
        createPortal(
          <div
            className="logout-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Logging out"
          >
            <div className="logout-spinner">
              <div className="spinner"></div>
              <p>Logging out...</p>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};

export default Navbar;