// import { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../context/AuthContext';
// import { toast } from 'react-toastify';

// type PropertyCardProps = {
//   id: number;
//   propertyName: string;
//   location: string;
//   startingBid: number;
//   currentBid: number;
//   bidders: number;
//   auctionStartDate?: string | null;
//   auctionEndDate?: string | null;
//   isAdmin?: boolean;
//   onDelete?: (id: number) => void;
//   onEdit?: (id: number) => void;
//   onViewBidders?: (id: number) => void;
//   onPlaceBid?: (id: number, currentBid: number) => void;
//   hasDocument?: boolean;
//   onViewDocument?: (id: number) => void | Promise<void>;
// };

// type CountdownResult = {
//   phase: 'scheduled' | 'live' | 'ended' | 'unscheduled';
//   label: string;
//   value: string;
//   subtext: string | null;
//   isUrgent: boolean;
//   canBid: boolean;
// };

// const pad2 = (n: number) => String(n).padStart(2, '0');

// const formatRemaining = (diffMs: number): string => {
//   const totalSeconds = Math.max(0, Math.floor(diffMs / 1000));
//   const days = Math.floor(totalSeconds / 86400);
//   const hours = Math.floor((totalSeconds % 86400) / 3600);
//   const minutes = Math.floor((totalSeconds % 3600) / 60);
//   const seconds = totalSeconds % 60;

//   if (days > 0) {
//     return `${days}d ${pad2(hours)}h ${pad2(minutes)}m ${pad2(seconds)}s`;
//   }

//   return `${pad2(hours)}h ${pad2(minutes)}m ${pad2(seconds)}s`;
// };

// const formatIstDateTime = (iso: string): string => {
//   const parsed = new Date(iso);
//   if (Number.isNaN(parsed.getTime())) return 'Invalid date';
//   return parsed.toLocaleString('en-IN', {
//     timeZone: 'Asia/Kolkata',
//     day: '2-digit',
//     month: 'short',
//     year: 'numeric',
//     hour: '2-digit',
//     minute: '2-digit',
//     hour12: true,
//   });
// };

// const getCountdown = (
//   startIso: string | null | undefined,
//   endIso: string | null | undefined,
//   nowMs: number
// ): CountdownResult => {
//   const endMs = endIso ? Date.parse(endIso) : NaN;
//   const startMs = startIso ? Date.parse(startIso) : NaN;

//   if (!Number.isFinite(endMs)) {
//     return {
//       phase: 'unscheduled',
//       label: 'Auction Timer',
//       value: 'Schedule Pending',
//       subtext: null,
//       isUrgent: false,
//       canBid: false,
//     };
//   }

//   const endSubtext = `Ends: ${formatIstDateTime(endIso!)} IST`;

//   if (Number.isFinite(startMs) && nowMs < startMs) {
//     return {
//       phase: 'scheduled',
//       label: 'Starts In',
//       value: formatRemaining(startMs - nowMs),
//       subtext: endSubtext,
//       isUrgent: false,
//       canBid: false,
//     };
//   }

//   const remainingMs = endMs - nowMs;
//   if (remainingMs <= 0) {
//     return {
//       phase: 'ended',
//       label: 'Auction Status',
//       value: 'Closed',
//       subtext: endSubtext,
//       isUrgent: false,
//       canBid: false,
//     };
//   }

//   return {
//     phase: 'live',
//     label: 'Ending In',
//     value: formatRemaining(remainingMs),
//     subtext: endSubtext,
//     isUrgent: remainingMs <= 15 * 60 * 1000,
//     canBid: true,
//   };
// };

// const PropertyCard = ({
//   id,
//   propertyName,
//   location,
//   startingBid,
//   currentBid,
//   bidders,
//   auctionStartDate,
//   auctionEndDate,
//   isAdmin = false,
//   onDelete,
//   onEdit,
//   onViewBidders,
//   onPlaceBid,
//   hasDocument = false,
//   onViewDocument,
// }: PropertyCardProps) => {
//   const navigate = useNavigate();
//   const { isAuthenticated } = useAuth();
//   const [nowMs, setNowMs] = useState<number>(() => Date.now());
//   const [loadingDocument, setLoadingDocument] = useState(false);

//   useEffect(() => {
//     const intervalId = window.setInterval(() => {
//       setNowMs(Date.now());
//     }, 1000);
//     return () => window.clearInterval(intervalId);
//   }, []);

//   const countdown = getCountdown(auctionStartDate, auctionEndDate, nowMs);

//   const handlePlaceBid = () => {
//     if (!countdown.canBid) {
//       return;
//     }

//     if (!isAuthenticated) {
//       toast.error('You first need to be signed in or logged in to place a bid.');
//       // navigate('/login');
//       return;
//     }

//     onPlaceBid?.(id, currentBid);
//   };

//   const handleViewDocument = async () => {
//     if (loadingDocument) return;

//     if (!hasDocument) {
//       toast.info('No document uploaded for this property yet.');
//       return;
//     }

//     if (!onViewDocument) {
//       toast.info('Document preview will be available soon.');
//       return;
//     }

//     try {
//       setLoadingDocument(true);
//       await onViewDocument(id);
//     } finally {
//       setLoadingDocument(false);
//     }
//   };

//   return (
//     <div className="property-card">
//       <div className="property-content">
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
//               <div className="bidders-badge">
//                 👥 {bidders} Bidders
//               </div>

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
//             <button
//               type="button"
//               className="place-bid-btn"
//               onClick={handlePlaceBid}
//               disabled={!countdown.canBid}
//             >
//               {countdown.phase === 'ended'
//                 ? 'Auction Closed'
//                 : countdown.phase === 'scheduled'
//                   ? 'Bidding Not Started'
//                   : '💰 Place Bid'}
//             </button>
//           )}
//         </div>

//         <div
//           className={`property-card-footer-timer is-${countdown.phase} ${
//             countdown.isUrgent ? 'is-urgent' : ''
//           }`}
//           role="timer"
//           aria-live="polite"
//         >
//           <div className="timer-row">
//             <span className="timer-label">{countdown.label}</span>
//             <span className="timer-value">{countdown.value}</span>
//           </div>
//           {countdown.subtext && (
//             <div className="timer-subtext">{countdown.subtext}</div>
//           )}
//           {(isAuthenticated || isAdmin) && (
//             <button
//               type="button"
//               className="view-document-btn"
//               onClick={handleViewDocument}
//               disabled={!hasDocument || loadingDocument}
//               aria-disabled={!hasDocument || loadingDocument}
//               title={
//                 hasDocument
//                   ? 'Open property document in a new tab'
//                   : 'No document uploaded for this property'
//               }
//             >
//               {loadingDocument
//                 ? 'Opening Document...'
//                 : hasDocument
//                   ? '📄 View Document'
//                   : '📄 No Document'}
//             </button>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default PropertyCard;







import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';

type PropertyCardProps = {
  id: number;
  propertyName: string;
  location: string;
  startingBid: number;
  currentBid: number;
  bidders: number;
  auctionStartDate?: string | null;
  auctionEndDate?: string | null;
  isAdmin?: boolean;
  onDelete?: (id: number) => void;
  onEdit?: (id: number) => void;
  onViewBidders?: (id: number) => void;
  onPlaceBid?: (id: number, currentBid: number) => void;
  hasDocument?: boolean;
  onViewDocument?: (id: number) => void | Promise<void>;
};

type CountdownResult = {
  phase: 'scheduled' | 'live' | 'ended' | 'unscheduled';
  label: string;
  value: string;
  subtext: string | null;
  isUrgent: boolean;
  canBid: boolean;
};

const pad2 = (n: number) => String(n).padStart(2, '0');

const formatRemaining = (diffMs: number): string => {
  const totalSeconds = Math.max(0, Math.floor(diffMs / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (days > 0) {
    return `${days}d ${pad2(hours)}h ${pad2(minutes)}m ${pad2(seconds)}s`;
  }

  return `${pad2(hours)}h ${pad2(minutes)}m ${pad2(seconds)}s`;
};

const formatIstDateTime = (iso: string): string => {
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return 'Invalid date';
  return parsed.toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
};

const getCountdown = (
  startIso: string | null | undefined,
  endIso: string | null | undefined,
  nowMs: number
): CountdownResult => {
  const endMs = endIso ? Date.parse(endIso) : NaN;
  const startMs = startIso ? Date.parse(startIso) : NaN;

  if (!Number.isFinite(endMs)) {
    return {
      phase: 'unscheduled',
      label: 'Auction Timer',
      value: 'Schedule Pending',
      subtext: null,
      isUrgent: false,
      canBid: false,
    };
  }

  const endSubtext = `Ends: ${formatIstDateTime(endIso!)} IST`;

  if (Number.isFinite(startMs) && nowMs < startMs) {
    return {
      phase: 'scheduled',
      label: 'Starts In',
      value: formatRemaining(startMs - nowMs),
      subtext: endSubtext,
      isUrgent: false,
      canBid: false,
    };
  }

  const remainingMs = endMs - nowMs;
  if (remainingMs <= 0) {
    return {
      phase: 'ended',
      label: 'Auction Status',
      value: 'Closed',
      subtext: endSubtext,
      isUrgent: false,
      canBid: false,
    };
  }

  return {
    phase: 'live',
    label: 'Ending In',
    value: formatRemaining(remainingMs),
    subtext: endSubtext,
    isUrgent: remainingMs <= 15 * 60 * 1000,
    canBid: true,
  };
};

const PropertyCard = ({
  id,
  propertyName,
  location,
  startingBid,
  currentBid,
  bidders,
  auctionStartDate,
  auctionEndDate,
  isAdmin = false,
  onDelete,
  onEdit,
  onViewBidders,
  onPlaceBid,
  hasDocument = false,
  onViewDocument,
}: PropertyCardProps) => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [loadingDocument, setLoadingDocument] = useState(false);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  const countdown = getCountdown(auctionStartDate, auctionEndDate, nowMs);
  const isLive = countdown.phase === 'live';

  const handlePlaceBid = () => {
    if (!countdown.canBid) {
      return;
    }

    if (!isAuthenticated) {
      toast.error('You first need to be signed in or logged in to place a bid.');
      // navigate('/login');
      return;
    }

    onPlaceBid?.(id, currentBid);
  };

  const handleViewDocument = async () => {
    if (loadingDocument) return;

    if (!hasDocument) {
      toast.info('No document uploaded for this property yet.');
      return;
    }

    if (!onViewDocument) {
      toast.info('Document preview will be available soon.');
      return;
    }

    try {
      setLoadingDocument(true);
      await onViewDocument(id);
    } finally {
      setLoadingDocument(false);
    }
  };

  return (
    <div className="property-card">
      <div className="property-content">
                <div className="property-card-top-row">
          <h3>{propertyName}</h3>

          {!isAdmin && (
            <span
              className={`auction-status-badge ${
                isLive ? 'is-live' : 'is-not-live'
              }`}
              title={
                isLive
                  ? 'Auction is currently live'
                  : countdown.phase === 'scheduled'
                    ? 'Auction has not started yet'
                    : countdown.phase === 'ended'
                      ? 'Auction has ended'
                      : 'Auction schedule pending'
              }
            >
              <span className="auction-status-dot" aria-hidden="true" />
              {isLive ? 'Live Auction' : 'Not Live'}
            </span>
          )}
        </div>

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
              <div className="bidders-badge">
                👥 {bidders} Bidders
              </div>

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
            <button
              type="button"
              className="place-bid-btn"
              onClick={handlePlaceBid}
              disabled={!countdown.canBid}
            >
              {countdown.phase === 'ended'
                ? 'Auction Closed'
                : countdown.phase === 'scheduled'
                  ? 'Bidding Not Started'
                  : '💰 Place Bid'}
            </button>
          )}
        </div>

        <div
          className={`property-card-footer-timer is-${countdown.phase} ${
            countdown.isUrgent ? 'is-urgent' : ''
          }`}
          role="timer"
          aria-live="polite"
        >
          <div className="timer-row">
            <span className="timer-label">{countdown.label}</span>
            <span className="timer-value">{countdown.value}</span>
          </div>
          {countdown.subtext && (
            <div className="timer-subtext">{countdown.subtext}</div>
          )}
          {(isAuthenticated || isAdmin) && (
            <button
              type="button"
              className="view-document-btn"
              onClick={handleViewDocument}
              disabled={!hasDocument || loadingDocument}
              aria-disabled={!hasDocument || loadingDocument}
              title={
                hasDocument
                  ? 'Open property document in a new tab'
                  : 'No document uploaded for this property'
              }
            >
              {loadingDocument
                ? 'Opening Document...'
                : hasDocument
                  ? '📄 View Document'
                  : '📄 No Document'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;



