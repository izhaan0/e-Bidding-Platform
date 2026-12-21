
// import { useState, useEffect } from 'react';
// import PropertyCard from '../components/PropertyCard';

// type Property = {
//   id: number;
//   property_address: string;
//   area_sqft: number | null;
//   starting_bid: number;
//   current_bid: number | null;
//   bidder_count: number;
//   is_active: boolean;
// };

// const UserDashboard = () => {
//   const [properties, setProperties] = useState<Property[]>([]);
//   const [propertiesLoading, setPropertiesLoading] = useState(true);
//   const [loading, setLoading] = useState(false);

//   const API_URL = 'http://localhost:8001';

//   useEffect(() => {
//     fetchProperties();
//   }, []);

//   const fetchProperties = async () => {
//     setPropertiesLoading(true);

//     try {
//       const response = await fetch(`${API_URL}/api/properties/`);

//       if (!response.ok) {
//         throw new Error('Failed to fetch properties');
//       }

//       const data = await response.json();
//       setProperties(data);
//     } catch (error) {
//       console.error('Error fetching properties:', error);
//     } finally {
//       setPropertiesLoading(false);
//     }
//   };

//   const handlePlaceBid = async (propertyId: number, currentBid: number) => {
//     const bidAmount = prompt(
//       `Current bid: ₹${currentBid.toLocaleString()}\nEnter your bid amount:`
//     );

//     if (!bidAmount) return;

//     const bid = parseFloat(bidAmount);

//     if (!Number.isFinite(bid) || bid <= currentBid) {
//       alert(`Bid must be higher than current bid: ₹${currentBid.toLocaleString()}`);
//       return;
//     }

//     setLoading(true);

//     try {
//       const response = await fetch(
//         `${API_URL}/api/properties/${propertyId}/place-bid`,
//         {
//           method: 'POST',
//           headers: { 'Content-Type': 'application/json' },
//           body: JSON.stringify({
//             property_id: propertyId,
//             bid_amount: bid,
//           }),
//         }
//       );

//       if (response.ok) {
//         await fetchProperties();
//         alert(`✅ Bid placed successfully! New bid: ₹${bid.toLocaleString()}`);
//       } else {
//         const error = await response.json();
//         alert(error.detail || 'Failed to place bid');
//       }
//     } catch (error) {
//       console.error('Error placing bid:', error);
//       alert('Network error. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleViewBidders = async (id: number) => {
//     try {
//       const response = await fetch(`${API_URL}/api/properties/${id}/bidders`);

//       if (!response.ok) {
//         throw new Error('Failed to fetch bidders');
//       }

//       const bidders = await response.json();

//       if (bidders.length === 0) {
//         alert('No bidders yet for this property.');
//         return;
//       }

//       const bidderList = bidders
//         .map(
//           (b: any, i: number) =>
//             `${i + 1}. ${b.user_name} - ₹${b.bid_amount.toLocaleString()}`
//         )
//         .join('\n');

//       alert(`📋 Bidders for Property:\n\n${bidderList}`);
//     } catch (error) {
//       console.error('Error fetching bidders:', error);
//       alert('Error fetching bidders');
//     }
//   };

//   return (
//     <div className="user-dashboard">
//       <div className="user-dashboard-container">

//         <div className="user-dashboard-header">
//           <h1>User Dashboard</h1>
//         </div>

//         {propertiesLoading ? (
//           <div className="empty-state">
//             <div className="empty-state-content">
//               <div className="empty-property-icon">⏳</div>
//               <p className="empty-message">Loading properties...</p>
//               <p className="empty-sub-message">
//                 Please wait while we fetch your properties.
//               </p>
//             </div>
//           </div>
//         ) : properties.length === 0 ? (
//           <div className="empty-state">
//             <div className="empty-state-content">
//               <div className="empty-icon">🏠</div>
//               <p className="empty-message">No Properties On Lease Yet</p>
//               <p className="coming-soon-text">
//                 ✨ Check back later for new properties available for bidding ✨
//               </p>
//             </div>
//           </div>
//         ) : (
//           <div className="property-grid">
//             {properties.map((property) => (
//               <PropertyCard
//                 key={property.id}
//                 id={property.id}
//                 propertyName={property.property_address}
//                 location={
//                   property.area_sqft !== null
//                     ? `${property.area_sqft.toLocaleString()} sq. ft.`
//                     : 'Area not specified'
//                 }
//                 startingBid={property.starting_bid}
//                 currentBid={property.current_bid ?? property.starting_bid}
//                 bidders={property.bidder_count}
//                 isAdmin={false}
//                 onViewBidders={handleViewBidders}
//                 onPlaceBid={handlePlaceBid}
//               />
//             ))}
//           </div>
//         )}

//       </div>
//     </div>
//   );
// };

// export default UserDashboard;







import { useState, useEffect } from 'react';
import PropertyCard from '../components/PropertyCard';

type Property = {
  id: number;
  property_address: string;
  area_sqft: number | null;
  starting_bid: number;
  current_bid: number | null;
  bidder_count: number;
  is_active: boolean;
};

const UserDashboard = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [propertiesLoading, setPropertiesLoading] = useState(true);
  const [loading, setLoading] = useState(false);

  const API_URL = 'http://localhost:8001';

  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    setPropertiesLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/properties/`);

      if (!response.ok) {
        throw new Error('Failed to fetch properties');
      }

      const data = await response.json();
      setProperties(data);
    } catch (error) {
      console.error('Error fetching properties:', error);
    } finally {
      setPropertiesLoading(false);
    }
  };

  const handlePlaceBid = async (propertyId: number, currentBid: number) => {
    const bidAmount = prompt(
      `Current bid: ₹${currentBid.toLocaleString()}\nEnter your bid amount:`
    );

    if (!bidAmount) return;

    const bid = parseFloat(bidAmount);

    if (!Number.isFinite(bid) || bid <= currentBid) {
      alert(`Bid must be higher than current bid: ₹${currentBid.toLocaleString()}`);
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/api/properties/${propertyId}/place-bid`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            property_id: propertyId,
            bid_amount: bid,
          }),
        }
      );

      if (response.ok) {
        await fetchProperties();
        alert(`✅ Bid placed successfully! New bid: ₹${bid.toLocaleString()}`);
      } else {
        const error = await response.json();
        alert(error.detail || 'Failed to place bid');
      }
    } catch (error) {
      console.error('Error placing bid:', error);
      alert('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // const handleViewBidders = async (id: number) => {
  //   try {
  //     const response = await fetch(`${API_URL}/api/properties/${id}/bidders`);

  //     if (!response.ok) {
  //       throw new Error('Failed to fetch bidders');
  //     }

  //     const bidders = await response.json();

  //     if (bidders.length === 0) {
  //       alert('No bidders yet for this property.');
  //       return;
  //     }

  //     const bidderList = bidders
  //       .map(
  //         (b: any, i: number) =>
  //           `${i + 1}. ${b.user_name} - ₹${b.bid_amount.toLocaleString()}`
  //       )
  //       .join('\n');

  //     alert(`📋 Bidders for Property:\n\n${bidderList}`);
  //   } catch (error) {
  //     console.error('Error fetching bidders:', error);
  //     alert('Error fetching bidders');
  //   }
  // };

  return (
    <div className="user-dashboard">
      <div className="user-dashboard-container">

        <div className="user-dashboard-header">
          <h1>User Dashboard</h1>
        </div>

        {propertiesLoading ? (
          <div className="empty-state">
            <div className="empty-state-content">
              <div className="empty-property-icon">⏳</div>
              <p className="empty-message">Loading properties...</p>
              <p className="empty-sub-message">
                Please wait while we fetch your properties.
              </p>
            </div>
          </div>
        ) : properties.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-content">
              <div className="empty-icon">🏠</div>
              <p className="empty-message">No Properties On Lease Yet</p>
              <p className="coming-soon-text">
                ✨ Check back later for new properties available for bidding ✨
              </p>
            </div>
          </div>
        ) : (
          <div className="property-grid">
            {properties.map((property) => (
              <PropertyCard
                key={property.id}
                id={property.id}
                propertyName={property.property_address}
                location={
                  property.area_sqft !== null
                    ? `${property.area_sqft.toLocaleString()} sq. ft.`
                    : 'Area not specified'
                }
                startingBid={property.starting_bid}
                currentBid={property.current_bid ?? property.starting_bid}
                bidders={property.bidder_count}
                isAdmin={false}
                // onViewBidders={handleViewBidders}
                onPlaceBid={handlePlaceBid}
              />
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default UserDashboard;


