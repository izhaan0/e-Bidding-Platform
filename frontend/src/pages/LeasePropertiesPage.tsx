// import { useState, useEffect } from 'react';
// import PropertyCard from '../components/PropertyCard';

// type Property = {
//   id: number;
//   property_address: string;
//   area_sqft: number | null;
//   starting_bid: number;
//   current_bid: number | null;
//   auction_start_date: string | null;
//   auction_end_date: string | null;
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
//                 auctionStartDate={property.auction_start_date}
//                 auctionEndDate={property.auction_end_date}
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



import { useState, useEffect, useMemo} from 'react';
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
type AuctionSortBucket = 0 | 1 | 2 | 3; // 0: live, 1: scheduled, 2: ended, 3: unscheduled

const parseTimestamp = (value: string | null | undefined): number | null => {
  if (!value) return null;
  const parsed = Date.parse(value);
  return Number.isFinite(parsed) ? parsed : null;
};

const getAuctionSortBucket = (
  startMs: number | null,
  endMs: number | null,
  nowMs: number
): AuctionSortBucket => {
  if (endMs === null) return 3;
  if (startMs !== null && nowMs < startMs) return 1;
  if (nowMs >= endMs) return 2;
  return 0;
};

const sortPropertiesByAuctionPriority = <
  T extends {
    id: number;
    auction_start_date?: string | null;
    auction_end_date?: string | null;
  }
>(
  items: T[]
): T[] => {
  const nowMs = Date.now();

  return [...items].sort((a, b) => {
    const startA = parseTimestamp(a.auction_start_date);
    const endA = parseTimestamp(a.auction_end_date);
    const startB = parseTimestamp(b.auction_start_date);
    const endB = parseTimestamp(b.auction_end_date);

    const bucketA = getAuctionSortBucket(startA, endA, nowMs);
    const bucketB = getAuctionSortBucket(startB, endB, nowMs);

    if (bucketA !== bucketB) return bucketA - bucketB;

    // Live: least time left to end first
    if (bucketA === 0) {
      if (endA! !== endB!) return endA! - endB!;
      return (startA ?? 0) - (startB ?? 0) || a.id - b.id;
    }

    // Scheduled: soonest to start first
    if (bucketA === 1) {
      if (startA! !== startB!) return startA! - startB!;
      if (endA! !== endB!) return endA! - endB!;
      return a.id - b.id;
    }

    // Ended: most recently ended first (or swap to endA! - endB! for chronological)
    if (bucketA === 2) {
      if (endA! !== endB!) return endB! - endA!;
      return a.id - b.id;
    }

    return a.id - b.id;
  });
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
  const sortedProperties = useMemo(
    () => sortPropertiesByAuctionPriority(properties),
    [properties]
  );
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
            {sortedProperties.map((property) => (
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