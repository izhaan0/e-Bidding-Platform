// import { useState } from 'react';
// import UserPropertyCard from '../components/UserPropertyCard';

// type Property = {
//   id: string;
//   propertyName: string;
//   location: string;
//   image: string;
//   startingBid?: number;
//   currentBid?: number;
//   bidders?: number;
//   auctionEndDate?: string;
// };

// const UserAccountDash = () => {
//   // This will come from backend later
//   const [properties, setProperties] = useState<Property[]>([]);

//   const handleViewBidders = (propertyName: string, bidders: number = 0) => {
//     alert(`🔜 View Bidders for "${propertyName}"\n\nTotal Bidders: ${bidders}\n\nFull bidder details coming soon with backend integration!`);
//   };

//   const handlePlaceBid = (propertyName: string, currentBid: number) => {
//     alert(`💰 Place Bid on "${propertyName}"\n\nCurrent Bid: ₹${currentBid.toLocaleString()}\n\n📋 Features coming soon:\n• Enter your bid amount\n• Real-time bidding updates\n• Outbid notifications\n• Bid history tracking\n\nBackend integration in progress!`);
//   };

//   return (
//     <>
//       <div className="user-dashboard">
//         <div className="user-dashboard-container">
//           {/* HEADER */}
//           <div className="user-dashboard-header">
//             <h1>User Dashboard</h1>
//           </div>

//           {/* COMING SOON BANNER */}
//           <div className="coming-soon-banner">
//             <div className="banner-content">
//               <span className="banner-icon">🚀</span>
//               <div className="banner-text">
//                 <strong>Bidding System Coming Soon!</strong>
//                 <p>Place competitive bids, track auctions in real-time, and win your dream property.</p>
//               </div>
//             </div>
//           </div>

//           {/* PROPERTY GRID - USER CAN ONLY VIEW AND BID */}
//           {properties.length === 0 ? (
//             <div className="empty-state">
//               <div className="empty-state-content">
//                 <div className="empty-icon">🏠</div>
//                 <p className="empty-message">No Properties On Lease Yet</p>
//                 <p className="coming-soon-text">✨ Check back later for new properties available for bidding ✨</p>
//               </div>
//             </div>
//           ) : (
//             <div className="property-grid">
//               {properties.map((property) => (
//                 <UserPropertyCard
//                   key={property.id}
//                   id={property.id}
//                   propertyName={property.propertyName}
//                   location={property.location}
//                   image={property.image}
//                   startingBid={property.startingBid}
//                   currentBid={property.currentBid}
//                   bidders={property.bidders}
//                   auctionEndDate={property.auctionEndDate}
//                   onViewBidders={handleViewBidders}
//                   onPlaceBid={handlePlaceBid}
//                 />
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     </>
//   );
// };

// export default UserAccountDash;