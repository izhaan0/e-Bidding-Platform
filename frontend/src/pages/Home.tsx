// this file is the home page of application. it contains the hero section, about section and contact section, it also contains the button to navigate to the user dashboard or 
// admin dashboard based on the user role. it also contains the contact information of the delhi waqf board. it also contains the about us section which contains the 
// information about the delhi waqf board. it also contains the hero section which contains the title and description of the application. it also contains the button to 
// navigate to the user dashboard or admin dashboard based on the user role. it also contains the contact information of the delhi waqf board. it also contains the about us 
// section which contains the information about the delhi waqf board.
// import { motion } from 'framer-motion'

// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';

// const Home = () => {
//   const navigate = useNavigate();
//   const { isAuthenticated, isAdmin } = useAuth();

//   const handleButtonClick = () => {
//     if (isAuthenticated && isAdmin) {
//       navigate('/admin');
//     } else {
//       navigate('/user');
//     }
//   };
  

//   const getButtonText = () => {
//     if (isAuthenticated && isAdmin) {
//       return 'My Dashboard';
//     }
//     return 'Explore Properties Available for Lease';
//   };

//   return (
//     <div>

//       {/* =========================
//           HERO SECTION
//       ========================= */}

//       <section id="home" className="hero-section">

//         <motion.div
//           initial={{ opacity: 0, y: 40 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 1 }}
//         >

//           <h1>
//             Delhi Waqf Property e-Bidding Portal
//           </h1>

//           <p>
//             A Transparent & Secure Digital Platform for Property Leasing,
//             Real-Time Competitive Auctions, and Fair Property Bidding
//             under the Delhi Waqf Board.
//           </p>
                                                        
//           <button className="hero-btn" onClick={handleButtonClick}>
//             {getButtonText()}
//           </button>
          

//         </motion.div>
//       </section>

//       {/* =========================
//           ABOUT SECTION
//       ========================= */}

//       <section id="about" className="about-page">

//         <div className="overlay">

//           <div className="page-container">

//             <h1>About Us</h1>

//             <div className="glass-card">
//             <p>The Delhi Waqf Board is a statutory body under the Revenue Department of the Government of NCT of Delhi, responsible for managing, supervising, and protecting Islamic religious properties (Auqaf) like mosques, dargahs, and graveyards in Delhi. Constituted under the Waqf Act, 1995, it ensures these properties are used for their intended pious or charitable purposes. Historically, Delhi's Wakf properties were managed by individual Mutawallies and loosely organized committees. Formal oversight began with the Jama Masjid Committee in 1862, followed by the Fateh Puri Committee in 1877 and the Anjuman Moidul Islam in 1893. To address mismanagement, the Delhi Muslim Wakf Act of 1943 established centralized control through the Sunni-Majlis-e-Aukaf and Shia-Majlis-e-Aukaf, which provided administrative frameworks until September 1962.</p>
//           </div>
//         </div>
//       </div>
//       </section>

//       {/* =========================
//           CONTACT SECTION
//       ========================= */}

//       <section id="contact" className="contact-page">

//         <div className="overlay">

//           <div className="page-container">

//             <h1>Contact Us</h1>

//             <div className="contact-card">

//               <h2>Delhi Waqf Board Support</h2>

//               <p>
//                 For auction-related queries, EMD assistance,
//                 bidding help, and technical support.
//               </p>

//               <br />

//               <p>
//                 Phone 1: 011-23274412
//               </p>

//               <p>
//                 Phone 2: 011-23275429
//               </p>

//               <br />

//               <p>
//                 For more information, visit our official website: &nbsp;
//                 <a href="https://waqfboard.delhi.gov.in/" target="_blank" rel="noopener noreferrer">
//                   https://waqfboard.delhi.gov.in/
//                 </a>
//               </p>
                

//             </div>
//           </div>
//         </div>
//       </section>

//     </div>
//   )
// }

// export default Home





import { motion } from 'framer-motion'

import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const navigate = useNavigate();
  const { isAuthenticated, isAdmin } = useAuth();

  const handleButtonClick = () => {
    if (isAuthenticated && isAdmin) {
      navigate('/admin');
    } else if (isAuthenticated) {
      navigate('/user');
    } else {
      navigate('/lease-properties');
    }
  };
  

  const getButtonText = () => {
    if (isAuthenticated && isAdmin) {
      return 'My Dashboard';
    }
    return 'Explore Properties Available for Lease';
  };

  return (
    <div>

      {/* =========================
          HERO SECTION
      ========================= */}

      <section id="home" className="hero-section">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >

          <h1>
            Delhi Waqf Property e-Bidding Portal
          </h1>

          <p>
            A Transparent & Secure Digital Platform for Property Leasing,
            Real-Time Competitive Auctions, and Fair Property Bidding
            under the Delhi Waqf Board.
          </p>
                                                        
          <button className="hero-btn" onClick={handleButtonClick}>
            {getButtonText()}
          </button>
          

        </motion.div>
      </section>

      {/* =========================
          ABOUT SECTION
      ========================= */}

      <section id="about" className="about-page">

        <div className="overlay">

          <div className="page-container">

            <h1>About Us</h1>

            <div className="glass-card">
            <p>The Delhi Waqf Board is a statutory body under the Revenue Department of the Government of NCT of Delhi, responsible for managing, supervising, and protecting Islamic religious properties (Auqaf) like mosques, dargahs, and graveyards in Delhi. Constituted under the Waqf Act, 1995, it ensures these properties are used for their intended pious or charitable purposes. Historically, Delhi's Wakf properties were managed by individual Mutawallies and loosely organized committees. Formal oversight began with the Jama Masjid Committee in 1862, followed by the Fateh Puri Committee in 1877 and the Anjuman Moidul Islam in 1893. To address mismanagement, the Delhi Muslim Wakf Act of 1943 established centralized control through the Sunni-Majlis-e-Aukaf and Shia-Majlis-e-Aukaf, which provided administrative frameworks until September 1962.</p>
          </div>
        </div>
      </div>
      </section>

      {/* =========================
          CONTACT SECTION
      ========================= */}

      <section id="contact" className="contact-page">

        <div className="overlay">

          <div className="page-container">

            <h1>Contact Us</h1>

            <div className="contact-card">

              <h2>Delhi Waqf Board Support</h2>

              <p>
                For auction-related queries, EMD assistance,
                bidding help, and technical support.
              </p>

              <br />

              <p>
                Phone 1: 011-23274412
              </p>

              <p>
                Phone 2: 011-23275429
              </p>

              <br />

              <p>
                For more information, visit our official website: &nbsp; 
                <br></br><a href="https://waqfboard.delhi.gov.in/" target="_blank" rel="noopener noreferrer">
                  https://waqfboard.delhi.gov.in/
                </a>
              </p>
                

            </div>
          </div>
        </div>
      </section>

    </div>
  )
}

export default Home