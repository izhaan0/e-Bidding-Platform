// import { Routes, Route } from 'react-router-dom';
// import Home from '../pages/Home';
// import AdminDashboard from '../pages/AdminDashboard';
// import UserDashboard from '../pages/UserDashboard';
// import LeasePropertiesPage from '../pages/LeasePropertiesPage';
// import ForgotPassword from '../pages/ForgotPassword';
// import VerifyResetOTP from '../pages/VerifyResetOTP';
// import ResetPassword from '../pages/ResetPassword';
// import Signup from '../pages/Signup';
// import Login from '../pages/Login';

// import ProtectedRoute from '../components/ProtectedRoute';
// import PublicRoute from '../components/PublicRoute';

// const AppRoutes = () => {
//   return (
//     <Routes>

//       {/* PUBLIC ROUTES - Accessible to Everyone */}

//       <Route path="/" element={<Home />} />

//       <Route path="/lease-properties" element={<LeasePropertiesPage />} />

      
//       {/* User Dashboard - Public Access */}
//       <Route
//         path="/user"
//         element={
//           <ProtectedRoute>
//             <UserDashboard />
//           </ProtectedRoute>
//         }
//       />


//       {/* AUTH ROUTES - Only accessible when NOT logged in */}

//       <Route
//         path="/login"
//         element={
//           <PublicRoute>
//             <Login />
//           </PublicRoute>
//         }
//       />

//       <Route
//         path="/signup"
//         element={
//           <PublicRoute>
//             <Signup />
//           </PublicRoute>
//         }
//       />

//       <Route
//         path="/forgot-password"
//         element={<ForgotPassword />}
//       />

//       <Route
//         path="/verify-reset-otp"
//         element={<VerifyResetOTP />}
//       />

//       <Route
//         path="/reset-password"
//         element={<ResetPassword />}
//       />


//       {/* ADMIN ROUTES - Admin Access Only */}

//       <Route
//         path="/admin"
//         element={
//           <ProtectedRoute requireAdmin={true}>
//             <AdminDashboard />
//           </ProtectedRoute>
//         }
//       />

//     </Routes>
//   );
// };

// export default AppRoutes;






import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import AdminDashboard from '../pages/AdminDashboard';
import UserDashboard from '../pages/UserDashboard';
import LeasePropertiesPage from '../pages/LeasePropertiesPage';
import NotFound from '../pages/NotFound';
import ForgotPassword from '../pages/ForgotPassword';
import VerifyResetOTP from '../pages/VerifyResetOTP';
import ResetPassword from '../pages/ResetPassword';
import Signup from '../pages/Signup';
import Login from '../pages/Login';

import ProtectedRoute from '../components/ProtectedRoute';
import PublicRoute from '../components/PublicRoute';

const AppRoutes = () => {
  return (
    <Routes>

      {/* PUBLIC ROUTES - Accessible to Everyone */}

      <Route path="/" element={<Home />} />

      <Route path="/lease-properties" element={<LeasePropertiesPage />} />


      {/* User Dashboard - Public Access */}
      <Route
        path="/user"
        element={
          <ProtectedRoute>
            <UserDashboard />
          </ProtectedRoute>
        }
      />


      {/* AUTH ROUTES - Only accessible when NOT logged in */}

      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />

      <Route
        path="/signup"
        element={
          <PublicRoute>
            <Signup />
          </PublicRoute>
        }
      />

      <Route
        path="/forgot-password"
        element={<ForgotPassword />}
      />

      <Route
        path="/verify-reset-otp"
        element={<VerifyResetOTP />}
      />

      <Route
        path="/reset-password"
        element={<ResetPassword />}
      />


      {/* ADMIN ROUTES - Admin Access Only */}

      <Route
        path="/admin"
        element={
          <ProtectedRoute requireAdmin={true}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      {/* Catch-all 404 route for any unknown URL (including /user-account) */}
      <Route path="*" element={<NotFound />} />

    </Routes>
  );
};

export default AppRoutes;
