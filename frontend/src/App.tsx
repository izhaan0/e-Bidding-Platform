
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


import Navbar from './components/Navbar.tsx'
import Footer from './components/Footer.tsx'
import AppRoutes from './routes/AppRoutes.tsx'

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <div className="page-content">
        <AppRoutes />
      </div>
      <Footer />
    </div>
  )
}

export default App