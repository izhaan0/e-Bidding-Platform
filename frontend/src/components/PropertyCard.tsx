// import { useState } from 'react';
// type PropertyCardProps = {
//   id: number;
//   propertyName: string;
//   location: string;
//   images: string[];
//   startingBid: number;
//   currentBid: number;
//   bidders: number;
//   isAdmin?: boolean;
//   onDelete?: (id: number) => void;
//   onEdit?: (id: number) => void;
//   onViewBidders?: (id: number) => void;
//   onPlaceBid?: (id: number, currentBid: number) => void;
// };

// const PropertyCard = ({
//   id,
//   propertyName,
//   location,
//   images,
//   startingBid,
//   currentBid,
//   bidders,
//   isAdmin = false,
//   onDelete,
//   onEdit,
//   onViewBidders,
//   onPlaceBid,
// }: PropertyCardProps) => {
//   const [currentImageIndex, setCurrentImageIndex] = useState(0);

//   const nextImage = () => {
//     setCurrentImageIndex((prev) => (prev + 1) % images.length);
//   };

//   const prevImage = () => {
//     setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
//   };

//   return (
//     <div className="property-card">
//       <div className="property-image-container">
//         <img src={images[currentImageIndex]} alt={propertyName} />
//         {images.length > 1 && (
//           <>
//             <button className="image-nav-btn prev" onClick={prevImage}>❮</button>
//             <button className="image-nav-btn next" onClick={nextImage}>❯</button>
//             <div className="image-counter">
//               {currentImageIndex + 1} / {images.length}
//             </div>
//           </>
//         )}
//         <div className="bidders-badge">👥 {bidders} Bidders</div>
//       </div>
      
//       <div className="property-content">
//         <h3>{propertyName}</h3>
//         <p className="location">📍 {location}</p>
        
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
//           {isAdmin ? (
//             <>
//               <button className="view-bidders-btn" onClick={() => onViewBidders?.(id)}>
//                 View Bidders ({bidders})
//               </button>
//               <button className="edit-btn" onClick={() => onEdit?.(id)}>
//                 ✏️ Edit
//               </button>
//               <button className="delete-btn" onClick={() => onDelete?.(id)}>
//                 Delete
//               </button>
//             </>
//           ) : (
//             <>
//               <button className="view-bidders-btn" onClick={() => onViewBidders?.(id)}>
//                 View Bidders ({bidders})
//               </button>
//               <button className="place-bid-btn" onClick={() => onPlaceBid?.(id, currentBid)}>
//                 💰 Place Bid
//               </button>
//             </>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PropertyCard;

type PropertyCardProps = {
  id: number;
  propertyName: string;
  location: string;
  images: string[];
  startingBid: number;
  currentBid: number;
  bidders: number;
  isAdmin?: boolean;
  onDelete?: (id: number) => void;
  onEdit?: (id: number) => void;
  onViewBidders?: (id: number) => void;
  onPlaceBid?: (id: number, currentBid: number) => void;
};

const PropertyCard = ({
  id,
  propertyName,
  location,
  startingBid,
  currentBid,
  bidders,
  isAdmin = false,
  onDelete,
  onEdit,
  onViewBidders,
  onPlaceBid,
}: PropertyCardProps) => {

  return (
    <div className="property-card">

      <div className="property-content">

        {/* BIDDERS BADGE */}
        <div className="bidders-badge">
          👥 {bidders} Bidders
        </div>

        {/* PROPERTY NAME */}
        <h3>{propertyName}</h3>

        {/* LOCATION */}
        <p className="location">📍 {location}</p>

        {/* BID INFORMATION */}
        <div className="bid-info">

          <div className="bid-details">
            <span className="bid-label">Starting Bid:</span>
            <span className="bid-amount">
              ₹{startingBid.toLocaleString()}
            </span>
          </div>

          <div className="bid-details current">
            <span className="bid-label">Current Bid:</span>
            <span className="bid-amount">
              ₹{currentBid.toLocaleString()}
            </span>
          </div>

        </div>

        {/* PROPERTY ACTIONS */}
        <div className="property-actions">

          {isAdmin ? (
            <>
              <button
                className="view-bidders-btn"
                onClick={() => onViewBidders?.(id)}
              >
                View Bidders ({bidders})
              </button>

              <button
                className="edit-btn"
                onClick={() => onEdit?.(id)}
              >
                ✏️ Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => onDelete?.(id)}
              >
                Delete
              </button>
            </>
          ) : (
            <>
              <button
                className="view-bidders-btn"
                onClick={() => onViewBidders?.(id)}
              >
                View Bidders ({bidders})
              </button>

              <button
                className="place-bid-btn"
                onClick={() => onPlaceBid?.(id, currentBid)}
              >
                💰 Place Bid
              </button>
            </>
          )}

        </div>

      </div>
    </div>
  );
};

export default PropertyCard;
