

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

// const LeasePropertiesPage = () => {
//   const [properties, setProperties] = useState<Property[]>([]);
//   const [propertiesLoading, setPropertiesLoading] = useState(true);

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

//   return (
//     <div className="user-dashboard">
//       <div className="user-dashboard-container">
//         <div className="user-dashboard-header">
//           <h1>Properties On Auction</h1>
//         </div>

//         {propertiesLoading ? (
//           <div className="empty-state">
//             <div className="empty-state-content">
//               <div className="empty-property-icon">⏳</div>
//               <p className="empty-message">Loading properties...</p>
//               <p className="empty-sub-message">
//                 Please wait while we fetch available properties.
//               </p>
//             </div>
//           </div>
//         ) : properties.length === 0 ? (
//           <div className="empty-state">
//             <div className="empty-state-content">
//               <div className="empty-icon">🏠</div>
//               <p className="empty-message">No Properties On Auction Yet</p>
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
//                     ? `${property.area_sqft.toLocaleString('en-IN')} sq. ft.`
//                     : 'Area not specified'
//                 }
//                 startingBid={property.starting_bid}
//                 currentBid={property.current_bid ?? property.starting_bid}
//                 bidders={property.bidder_count}
//                 isAdmin={false}
//               />
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default LeasePropertiesPage;



import { useState, useEffect } from 'react';
import PropertyCard from '../components/PropertyCard';

type Property = {
  id: number;
  property_address: string;
  area_sqft: number | null;
  starting_bid: number;
  current_bid: number | null;
  auction_start_date: string | null;
  auction_end_date: string | null;
  bidder_count: number;
  is_active: boolean;
};

const LeasePropertiesPage = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [propertiesLoading, setPropertiesLoading] = useState(true);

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

  return (
    <div className="user-dashboard">
      <div className="user-dashboard-container">
        <div className="user-dashboard-header">
          <h1>Properties On Auction</h1>
        </div>

        {propertiesLoading ? (
          <div className="empty-state">
            <div className="empty-state-content">
              <div className="empty-property-icon">⏳</div>
              <p className="empty-message">Loading properties...</p>
              <p className="empty-sub-message">
                Please wait while we fetch available properties.
              </p>
            </div>
          </div>
        ) : properties.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-content">
              <div className="empty-icon">🏠</div>
              <p className="empty-message">No Properties On Auction Yet</p>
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
                    ? `${property.area_sqft.toLocaleString('en-IN')} sq. ft.`
                    : 'Area not specified'
                }
                
                startingBid={property.starting_bid}
                currentBid={property.current_bid ?? property.starting_bid}
                auctionStartDate={property.auction_start_date}
                auctionEndDate={property.auction_end_date}
                bidders={property.bidder_count}
                isAdmin={false}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default LeasePropertiesPage;