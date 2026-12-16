// import { Routes, Route } from 'react-router-dom';
// import Home from '../pages/Home';
// // import AboutUs from '../pages/AboutUs';
// // import ContactUs from '../pages/ContactUs';
// import AdminDashboard from '../pages/AdminDashboard';
// import UserDashboard from '../pages/UserDashboard';
// import UserAccountDash from '../pages/UserAccountDash';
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
//       {/* Public Routes - Accessible to everyone */}
//       <Route path="/" element={<Home />} />
//       {/* <Route path="/about" element={<AboutUs />} /> */}
//       {/* <Route path="/contact" element={<ContactUs />} /> */}
      
//       {/* Auth Routes - Only accessible when NOT logged in */}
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

//       <Route path="/forgot-password" element={<ForgotPassword />} />
//       <Route path="/verify-reset-otp" element={<VerifyResetOTP />} />
//       <Route path="/reset-password" element={<ResetPassword />} />
      
//       {/* Protected Routes - User only */}
//       <Route 
//         path="/user-account" 
//         element={
//           <ProtectedRoute requireAdmin={false}>
//             <UserAccountDash />
//           </ProtectedRoute>
//         } 
//       />
      
//       <Route 
//         path="/user" 
//         element={
//           <ProtectedRoute requireAdmin={false}>
//             <UserDashboard />
//           </ProtectedRoute>
//         } 
//       />
      
//       {/* Protected Routes - Admin only */}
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
// import AboutUs from '../pages/AboutUs';
// import ContactUs from '../pages/ContactUs';
import AdminDashboard from '../pages/AdminDashboard';
import UserDashboard from '../pages/UserDashboard';
// import UserAccountDash from '../pages/UserAccountDash';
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
      {/* Public Routes - Accessible to everyone */}
      <Route path="/" element={<Home />} />
      {/* <Route path="/about" element={<AboutUs />} /> */}
      {/* <Route path="/contact" element={<ContactUs />} /> */}
      
      {/* Auth Routes - Only accessible when NOT logged in */}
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

      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/verify-reset-otp" element={<VerifyResetOTP />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      
      {/* Protected Routes - User only */}
      {/* <Route 
        path="/user-account" 
        element={
          <ProtectedRoute requireAdmin={false}>
            <UserAccountDash />
          </ProtectedRoute>
        } 
      /> */}
      
      <Route 
        path="/user" 
        element={
          <ProtectedRoute requireAdmin={false}>
            <UserDashboard />
          </ProtectedRoute>
        } 
      />
      
      {/* Protected Routes - Admin only */}
      <Route 
        path="/admin" 
        element={
          <ProtectedRoute requireAdmin={true}>
            <AdminDashboard />
          </ProtectedRoute>
        } 
      />
    </Routes>
  );
};

export default AppRoutes;