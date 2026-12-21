// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';

// type PropertyCardProps = {
//   id: number;
//   propertyName: string;
//   location: string;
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
//   startingBid,
//   currentBid,
//   bidders,
//   isAdmin = false,
//   onDelete,
//   onEdit,
//   onViewBidders,
//   onPlaceBid,
// }: PropertyCardProps) => {

//   const navigate = useNavigate();
//   const { isAuthenticated } = useAuth();

//   // Handle Place Bid
//   const handlePlaceBid = () => {

//     // Check whether user is logged in
//     if (!isAuthenticated) {
//       navigate('/login');
//       return;
//     }

//     // Continue with existing bidding functionality
//     onPlaceBid?.(id, currentBid);
//   };

//   return (
//     <div className="property-card">
//       <div className="property-content">

//         <div className="bidders-badge">
//           👥 {bidders} Bidders
//         </div>

//         <h3>{propertyName}</h3>

//         <p className="location">📐 {location}</p>

//         <div className="bid-info">

//           <div className="bid-details">
//             <span className="bid-label">Starting Bid:</span>
//             <span className="bid-amount">
//               ₹{startingBid.toLocaleString('en-IN')}
//             </span>
//           </div>

//           <div className="bid-details current">
//             <span className="bid-label">Current Bid:</span>
//             <span className="bid-amount">
//               ₹{currentBid.toLocaleString('en-IN')}
//             </span>
//           </div>

//         </div>

//         <div className="property-actions">

//           {isAdmin ? (
//             <>
//               <button
//                 className="view-bidders-btn"
//                 onClick={() => onViewBidders?.(id)}
//               >
//                 View Bidders ({bidders})
//               </button>

//               <button
//                 className="edit-btn"
//                 onClick={() => onEdit?.(id)}
//               >
//                 ✏️ Edit
//               </button>

//               <button
//                 className="delete-btn"
//                 onClick={() => onDelete?.(id)}
//               >
//                 Delete
//               </button>
//             </>
//           ) : (
//             <>
//               <button
//                 className="view-bidders-btn"
//                 onClick={() => onViewBidders?.(id)}
//               >
//                 View Bidders ({bidders})
//               </button>

//               <button
//                 className="place-bid-btn"
//                 onClick={handlePlaceBid}
//               >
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








import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

type PropertyCardProps = {
  id: number;
  propertyName: string;
  location: string;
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

  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  // Handle Place Bid
const handlePlaceBid = () => {

  if (!isAuthenticated) {
    alert('Please Sign Up / Login first to place a bid.');

    navigate('/login');
    return;
  }

  onPlaceBid?.(id, currentBid);
};

  return (
    <div className="property-card">
      <div className="property-content">

        <div className="bidders-badge">
          👥 {bidders} Bidders
        </div>

        <h3>{propertyName}</h3>

        <p className="location">📐 {location}</p>

        <div className="bid-info">

          <div className="bid-details">
            <span className="bid-label">Starting Bid:</span>
            <span className="bid-amount">
              ₹{startingBid.toLocaleString('en-IN')}
            </span>
          </div>

          <div className="bid-details current">
            <span className="bid-label">Current Bid:</span>
            <span className="bid-amount">
              ₹{currentBid.toLocaleString('en-IN')}
            </span>
          </div>

        </div>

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
                    className="place-bid-btn"
                    onClick={handlePlaceBid}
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



