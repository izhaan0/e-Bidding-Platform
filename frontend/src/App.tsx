// import Navbar from './components/Navbar.tsx'
// import Footer from './components/Footer.tsx'
// import AppRoutes from './routes/AppRoutes.tsx'


// function App() {
//   return (
//     <div className="app-container">
//       <Navbar />
//       <div className="page-content">
//         <AppRoutes />
//       </div>
//       <Footer />
//     </div>
//   )
// }

// export default App


import { useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.tsx';
import Footer from './components/Footer.tsx';
import AppRoutes from './routes/AppRoutes.tsx';

function App() {
  const location = useLocation();

  // Routes where the full footer should NOT be shown
  const hideFooterRoutes = [
    '/login',
    '/signup',
    '/forgot-password',
    '/verify-reset-otp',
    '/reset-password',
  ];

  const shouldShowFooter = !hideFooterRoutes.includes(location.pathname);

  return (
    <div className="app-container">
      <Navbar />
      <div className="page-content">
        <AppRoutes />
      </div>
      {shouldShowFooter && <Footer />}
    </div>
  );
}

export default App;