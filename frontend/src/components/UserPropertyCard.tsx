// UserPropertyCard.tsx
// type UserPropertyCardProps = {
//   id: string;
//   propertyName: string;
//   location: string;
//   image: string;
//   startingBid?: number;
//   currentBid?: number;
//   bidders?: number;
//   auctionEndDate?: string;
//   onViewBidders: (propertyName: string, bidders: number) => void;
//   onPlaceBid: (propertyName: string, currentBid: number) => void;
// };

// const UserPropertyCard = ({
  
//   propertyName,
//   location,
//   startingBid = 100000,
//   currentBid = 150000,
//   bidders = 0,
//   auctionEndDate = "2025-12-31",
//   onViewBidders,
//   onPlaceBid,
// }: UserPropertyCardProps) => {
  
//   const handleViewBiddersClick = () => {
//     onViewBidders(propertyName, bidders);
//   };

//   const handlePlaceBidClick = () => {
//     onPlaceBid(propertyName, currentBid);
//   };

//   return (
//     <div className="property-card user-property-card">
//       <div className="property-image-container">
//         <div className="bidders-badge">👥 {bidders} Bidders</div>
//         {auctionEndDate && (
//           <div className="auction-timer-badge">
//             ⏰ Ends: {new Date(auctionEndDate).toLocaleDateString()}
//           </div>
//         )}
//       </div>
//       <div className="property-content">
//         <h3>{propertyName}</h3>
//         <p className="location">📐{location}</p>
        
//         {/* Bid Information */}
//         <div className="bid-info">
//           <div className="bid-details">
//             <span className="bid-label">Starting Bid:</span>
//             <span className="bid-amount">₹{startingBid.toLocaleString()}</span>
//           </div>
//           <div className="bid-details current">
//             <span className="bid-label">Current Bid:</span>
//             <span className="bid-amount">₹{currentBid.toLocaleString()}</span>
//           </div>
//         </div>
        
//         <div className="property-actions">
//           <button
//             className="view-bidders-btn"
//             onClick={handleViewBiddersClick}
//           >
//             View Bidders ({bidders})
//           </button>
//           <button className="place-bid-btn" onClick={handlePlaceBidClick}>
//             💰 Place Bid
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default UserPropertyCard;