
// import { useState, useEffect, useRef } from 'react';
// import PropertyCard from '../components/PropertyCard';

// type Property = {
//   id: number;
//   property_address: string;
//   area_sqft: number | null;
//   property_name?: string | null;
//   location?: string | null;
//   starting_bid: number;
//   current_bid: number | null;
//   auction_start_date: string | null;
//   auction_end_date: string | null;
//   bidder_count: number;
//   is_active: boolean;
//   created_by?: number;
//   created_at?: string;
//   updated_at?: string | null;
// };

// type PropertyForm = {
//   property_address: string;
//   area_sqft: string;
//   starting_bid: string;
//   auction_start_date: string;
//   auction_end_date: string;
// };

// const initialPropertyForm: PropertyForm = {
//   property_address: '',
//   area_sqft: '',
//   starting_bid: '',
//   auction_start_date: '',
//   auction_end_date: ''
// };

// // Convert a local datetime input into a timezone-aware ISO timestamp.
// const toISOString = (value: string): string => {
//   return new Date(value).toISOString();
// };

// // Convert a server ISO timestamp into the format required by
// // an HTML datetime-local input, using the admin's local timezone.
// const toLocalDateTime = (value: string | null | undefined): string => {
//   if (!value) return '';

//   const date = new Date(value);

//   if (Number.isNaN(date.getTime())) return '';

//   const offset = date.getTimezoneOffset() * 60000;

//   return new Date(date.getTime() - offset)
//     .toISOString()
//     .slice(0, 16);
// };

// const AdminDashboard = () => {
//   const [properties, setProperties] = useState<Property[]>([]);
//   const [showAddModal, setShowAddModal] = useState(false);
//   const [showEditModal, setShowEditModal] = useState(false);
//   const [editingProperty, setEditingProperty] = useState<Property | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [propertiesLoading, setPropertiesLoading] = useState(true);

//   const [newProperty, setNewProperty] = useState<PropertyForm>({
//     ...initialPropertyForm
//   });

//   const [selectedNotice, setSelectedNotice] = useState<File | null>(null);
//   const [editSelectedNotice, setEditSelectedNotice] = useState<File | null>(null);

//   const noticeInputRef = useRef<HTMLInputElement>(null);
//   const editNoticeInputRef = useRef<HTMLInputElement>(null);

//   const API_URL = 'http://localhost:8001';

//   // Fetch properties on load
//   useEffect(() => {
//     fetchProperties();
//   }, []);

//   const fetchProperties = async () => {
//     try {
//       const response = await fetch(`${API_URL}/api/properties/`);

//       if (!response.ok) {
//         throw new Error('Failed to fetch properties');
//       }

//       const data = await response.json();
//       setProperties(data);

//     } catch (error) {
//       console.error('Error fetching properties:', error);
//       alert('Unable to load properties. Please refresh the page.');

//     } finally {
//       setPropertiesLoading(false);
//     }
//   };

//   // Validate the property form before submitting.
//   const validatePropertyForm = (form: PropertyForm): boolean => {
//     if (!form.property_address.trim()) {
//       alert('Please enter the complete property address.');
//       return false;
//     }

//     if (!form.area_sqft.trim()) {
//       alert('Please enter the property area in square feet.');
//       return false;
//     }

//     const area = Number(form.area_sqft);

//     if (!Number.isFinite(area) || area <= 0) {
//       alert('Please enter a valid property area greater than zero.');
//       return false;
//     }

//     if (!form.starting_bid.trim()) {
//       alert('Please enter the starting bid amount.');
//       return false;
//     }

//     const startingBid = Number(form.starting_bid);

//     if (!Number.isFinite(startingBid) || startingBid <= 0) {
//       alert('Please enter a valid starting bid amount.');
//       return false;
//     }

//     if (!form.auction_start_date || !form.auction_end_date) {
//       alert('Please select both auction starting and ending dates.');
//       return false;
//     }

//     const startDate = new Date(form.auction_start_date);
//     const endDate = new Date(form.auction_end_date);

//     if (
//       Number.isNaN(startDate.getTime()) ||
//       Number.isNaN(endDate.getTime())
//     ) {
//       alert('Please enter valid auction dates and times.');
//       return false;
//     }

//     if (endDate <= startDate) {
//       alert('Auction ending date and time must be later than the starting date and time.');
//       return false;
//     }

//     return true;
//   };

//   // ADD PROPERTY
//   const handleAddProperty = async () => {
//     if (!validatePropertyForm(newProperty)) return;

//     setLoading(true);

//     try {
//       const response = await fetch(`${API_URL}/api/properties/`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           property_address: newProperty.property_address.trim(),
//           area_sqft: Number(newProperty.area_sqft),
//           starting_bid: Number(newProperty.starting_bid),
//           auction_start_date: toISOString(newProperty.auction_start_date),
//           auction_end_date: toISOString(newProperty.auction_end_date)
//         }),
//       });

//       if (response.ok) {
//         await fetchProperties();

//         setShowAddModal(false);
//         setNewProperty({ ...initialPropertyForm });
//         setSelectedNotice(null);

//         if (noticeInputRef.current) {
//           noticeInputRef.current.value = '';
//         }

//         alert('Property added successfully!');

//       } else {
//         const error = await response.json();

//         console.error('Add Property API Error:', error);

//         const errorMessage =
//           typeof error.detail === 'string'
//             ? error.detail
//             : JSON.stringify(error.detail || error, null, 2);

//         alert(errorMessage || 'Failed to add property.');
//       }

//     } catch (error) {
//       console.error('Error adding property:', error);
//       alert('Network error. Please check your connection and try again.');

//     } finally {
//       setLoading(false);
//     }
//   };

//   // DELETE PROPERTY
//   const handleDeleteProperty = async (id: number) => {
//     if (!confirm('Are you sure you want to delete this property?')) return;

//     try {
//       const response = await fetch(`${API_URL}/api/properties/${id}`, {
//         method: 'DELETE',
//       });

//       if (response.ok) {
//         await fetchProperties();
//         alert('Property deleted successfully!');
//       } else {
//         const error = await response.json();
//         alert(error.detail || 'Failed to delete property.');
//       }

//     } catch (error) {
//       console.error('Error deleting property:', error);
//       alert('Network error. Please try again.');
//     }
//   };

//   // Open the edit modal with the selected property's existing details.
//   const openEditModal = (id: number) => {
//     const prop = properties.find(p => p.id === id);

//     if (!prop) {
//       alert('Property details could not be found.');
//       return;
//     }

//     setEditingProperty({
//       ...prop,
//       property_address: prop.property_address || prop.property_name || '',
//       area_sqft: prop.area_sqft ?? null,
//       auction_start_date: prop.auction_start_date || null,
//       auction_end_date: prop.auction_end_date || null
//     });

//     setEditSelectedNotice(null);

//     if (editNoticeInputRef.current) {
//       editNoticeInputRef.current.value = '';
//     }

//     setShowEditModal(true);
//   };

//   // EDIT PROPERTY
//   const handleEditProperty = async () => {
//     if (!editingProperty) return;

//     if (!editingProperty.property_address.trim()) {
//       alert('Please enter the complete property address.');
//       return;
//     }

//     if (
//       editingProperty.area_sqft === null ||
//       !Number.isFinite(Number(editingProperty.area_sqft)) ||
//       Number(editingProperty.area_sqft) <= 0
//     ) {
//       alert('Please enter a valid property area greater than zero.');
//       return;
//     }

//     if (
//       !Number.isFinite(editingProperty.starting_bid) ||
//       editingProperty.starting_bid <= 0
//     ) {
//       alert('Please enter a valid starting bid amount.');
//       return;
//     }

//     if (
//       !editingProperty.auction_start_date ||
//       !editingProperty.auction_end_date
//     ) {
//       alert('Please configure both auction starting and ending dates.');
//       return;
//     }

//     const startDate = new Date(editingProperty.auction_start_date);
//     const endDate = new Date(editingProperty.auction_end_date);

//     if (
//       Number.isNaN(startDate.getTime()) ||
//       Number.isNaN(endDate.getTime()) ||
//       endDate <= startDate
//     ) {
//       alert('Auction ending date and time must be later than the starting date and time.');
//       return;
//     }

//     setLoading(true);

//     try {
//       const response = await fetch(
//         `${API_URL}/api/properties/${editingProperty.id}`,
//         {
//           method: 'PUT',
//           headers: {
//             'Content-Type': 'application/json',
//           },
//           body: JSON.stringify({
//             property_address: editingProperty.property_address.trim(),
//             area_sqft: Number(editingProperty.area_sqft),
//             starting_bid: Number(editingProperty.starting_bid),
//             auction_start_date: toISOString(editingProperty.auction_start_date),
//             auction_end_date: toISOString(editingProperty.auction_end_date)
//           }),
//         }
//       );

//       if (response.ok) {
//         await fetchProperties();

//         setShowEditModal(false);
//         setEditingProperty(null);
//         setEditSelectedNotice(null);

//         alert('Property details updated successfully!');

//       } else {
//         const error = await response.json();

//         const errorMessage =
//           typeof error.detail === 'string'
//             ? error.detail
//             : JSON.stringify(error.detail || error, null, 2);

//         alert(errorMessage || 'Failed to update property.');
//       }

//     } catch (error) {
//       console.error('Error updating property:', error);
//       alert('Network error. Please try again.');

//     } finally {
//       setLoading(false);
//     }
//   };

//   // VIEW BIDDERS
//   const handleViewBidders = async (id: number) => {
//     try {
//       const response = await fetch(
//         `${API_URL}/api/properties/${id}/bidders`
//       );

//       if (!response.ok) {
//         throw new Error('Failed to fetch bidders');
//       }

//       const bidders = await response.json();

//       if (bidders.length === 0) {
//         alert('No bidders yet for this property.');
//         return;
//       }

//       const bidderList = bidders.map(
//         (b: any, i: number) =>
//           `${i + 1}. ${b.user_name} - ₹${b.bid_amount.toLocaleString()}`
//       ).join('\n');

//       alert(`📋 Bidders for Property #${id}:\n\n${bidderList}`);

//     } catch (error) {
//       console.error('Error fetching bidders:', error);
//       alert('Error fetching bidders. Please try again.');
//     }
//   };

//   // Handle notice file selection.
//   // This only selects the file locally; it does not upload it.
//   const handleNoticeSelection = (
//     event: React.ChangeEvent<HTMLInputElement>,
//     isEdit: boolean = false
//   ) => {
//     const file = event.target.files?.[0] || null;

//     if (!file) return;

//     const allowedExtensions = /\.(pdf|doc|docx)$/i;

//     if (!allowedExtensions.test(file.name)) {
//       alert('Please select a PDF, DOC, or DOCX document.');
//       event.target.value = '';
//       return;
//     }

//     if (file.size > 10 * 1024 * 1024) {
//       alert('The selected document must be 10 MB or smaller.');
//       event.target.value = '';
//       return;
//     }

//     if (isEdit) {
//       setEditSelectedNotice(file);
//     } else {
//       setSelectedNotice(file);
//     }
//   };

//   return (
//     <>
//       <div className="admin-dashboard">
//         <div className="admin-dashboard-container">

//           {/* HEADER */}
//           <div className="admin-dashboard-header">
//             <h1>Admin Dashboard</h1>

//             <button
//               className="add-property-btn"
//               onClick={() => setShowAddModal(true)}
//             >
//               + Add Property
//             </button>
//           </div>

//           {/* PROPERTY GRID */}

//           {propertiesLoading ? (

//             <div className="empty-state">
//               <div className="empty-state-content">
//                 <div className="empty-property-icon">⏳</div>
//                 <p className="empty-message">Loading properties...</p>
//                 <p className="empty-sub-message">
//                   Please wait while we fetch your properties.
//                 </p>
//               </div>
//             </div>

//           ) : properties.length === 0 ? (

//             <div className="empty-state">
//               <div className="empty-state-content">
//                 <div className="empty-property-icon">🏠</div>
//                 <p className="empty-message">No properties yet</p>
//                 <p className="empty-sub-message">
//                   Click the "Add Property" button to list your first property.
//                 </p>
//               </div>
//             </div>

//           ) : (

//             <div className="property-grid">
//               {properties.map((property) => (
//                 <PropertyCard
//                   key={property.id}
//                   id={property.id}
//                   propertyName={
//                     property.property_address || property.property_name || 'Property'
//                   }
//                   location={
//                     property.area_sqft !== null && property.area_sqft !== undefined
//                       ? `${property.area_sqft.toLocaleString()} sq. ft.`
//                       : property.location || 'Area not specified'
//                   }
//                   auctionStartDate={property.auction_start_date}
//                   auctionEndDate={property.auction_end_date}
//                   startingBid={property.starting_bid}
//                   currentBid={property.current_bid ?? property.starting_bid}
//                   bidders={property.bidder_count}
//                   isAdmin={true}
//                   onDelete={handleDeleteProperty}
//                   onEdit={openEditModal}
//                   onViewBidders={handleViewBidders}
//                 />
//               ))}
//             </div>

//           )}

//         </div>
//       </div>

//       {/* ADD PROPERTY MODAL */}
//       {showAddModal && (

//         <div
//           className="modal-overlay"
//           onClick={() => {
//             if (!loading) {
//               setShowAddModal(false);
//               setSelectedNotice(null);
//             }
//           }}
//         >
//           <div
//             className="modal-content property-form-modal"
//             onClick={(e) => e.stopPropagation()}
//           >

//             <div className="property-form-heading">
//               <div>
//                 <h2>Add New Property</h2>
//                 <p>Enter the property information and auction schedule.</p>
//               </div>

//               <button
//                 type="button"
//                 className="modal-close-btn"
//                 onClick={() => {
//                   setShowAddModal(false);
//                   setSelectedNotice(null);
//                 }}
//                 disabled={loading}
//                 aria-label="Close add property form"
//               >
//                 ×
//               </button>
//             </div>

//             <div className="property-form-section">
//               <h3>Property Information</h3>

//               {/* PROPERTY ADDRESS */}
//               <div className="form-group">
//                 <label htmlFor="property-address">
//                   Property Address <span className="required-mark">*</span>
//                 </label>

//                 <input
//                   id="property-address"
//                   type="text"
//                   placeholder="Enter complete property address"
//                   value={newProperty.property_address}
//                   onChange={(e) =>
//                     setNewProperty({
//                       ...newProperty,
//                       property_address: e.target.value
//                     })
//                   }
//                   maxLength={500}
//                 />
//               </div>

//               {/* AREA */}
//               <div className="form-group">
//                 <label htmlFor="property-area">
//                   Area (in sq. ft.) <span className="required-mark">*</span>
//                 </label>

//                 <input
//                   id="property-area"
//                   type="number"
//                   min="0.01"
//                   step="0.01"
//                   placeholder="Enter property area in square feet"
//                   value={newProperty.area_sqft}
//                   onChange={(e) =>
//                     setNewProperty({
//                       ...newProperty,
//                       area_sqft: e.target.value
//                     })
//                   }
//                 />
//               </div>

//               {/* STARTING BID */}
//               <div className="form-group">
//                 <label htmlFor="starting-bid">
//                   Starting Bid (₹) <span className="required-mark">*</span>
//                 </label>

//                 <input
//                   id="starting-bid"
//                   type="number"
//                   min="0.01"
//                   step="0.01"
//                   placeholder="Enter starting bid amount"
//                   value={newProperty.starting_bid}
//                   onChange={(e) =>
//                     setNewProperty({
//                       ...newProperty,
//                       starting_bid: e.target.value
//                     })
//                   }
//                 />
//               </div>
//             </div>

//             {/* AUCTION SCHEDULE */}
//             <div className="property-form-section">
//               <h3>Auction Schedule</h3>

//               <p className="form-section-description">
//                 Set the period during which users will be allowed to place bids.
//               </p>

//               <div className="auction-date-grid">

//                 <div className="form-group">
//                   <label htmlFor="auction-start">
//                     Auction Starting Date &amp; Time{' '}
//                     <span className="required-mark">*</span>
//                   </label>

//                   <input
//                     id="auction-start"
//                     type="datetime-local"
//                     value={newProperty.auction_start_date}
//                     onChange={(e) =>
//                       setNewProperty({
//                         ...newProperty,
//                         auction_start_date: e.target.value
//                       })
//                     }
//                   />
//                 </div>

//                 <div className="form-group">
//                   <label htmlFor="auction-end">
//                     Auction Ending Date &amp; Time{' '}
//                     <span className="required-mark">*</span>
//                   </label>

//                   <input
//                     id="auction-end"
//                     type="datetime-local"
//                     min={newProperty.auction_start_date || undefined}
//                     value={newProperty.auction_end_date}
//                     onChange={(e) =>
//                       setNewProperty({
//                         ...newProperty,
//                         auction_end_date: e.target.value
//                       })
//                     }
//                   />
//                 </div>

//               </div>

//               <div className="auction-info-note">
//                 <span>ⓘ</span>
//                 Bidding will only be permitted between the configured starting
//                 and ending date and time.
//               </div>
//             </div>

//             {/* IMPORTANT NOTICE */}
//             <div className="property-form-section">
//               <h3>Important Notice</h3>

//               <p className="form-section-description">
//                 Select an official notice document for this property.
//               </p>

//               <input
//                 ref={noticeInputRef}
//                 type="file"
//                 accept=".pdf,.doc,.docx"
//                 className="notice-hidden-input"
//                 onChange={(e) => handleNoticeSelection(e)}
//               />

//               <div className="notice-upload-area">
//                 <div className="notice-upload-icon">📄</div>

//                 <div className="notice-upload-details">
//                   <strong>
//                     {selectedNotice
//                       ? selectedNotice.name
//                       : 'Choose Important Notice'}
//                   </strong>

//                   <span>
//                     {selectedNotice
//                       ? `${(selectedNotice.size / 1024 / 1024).toFixed(2)} MB · Selected locally`
//                       : 'PDF, DOC or DOCX · Maximum 10 MB'}
//                   </span>
//                 </div>

//                 <button
//                   type="button"
//                   className="notice-select-btn"
//                   onClick={() => noticeInputRef.current?.click()}
//                 >
//                   {selectedNotice ? 'Change File' : 'Choose File'}
//                 </button>
//               </div>

//               <p className="notice-upload-disclaimer">
//                 The document is only selected on this screen. It will not be
//                 uploaded or saved at this stage.
//               </p>
//             </div>

//             {/* BUTTONS */}
//             <div className="modal-actions">

//               <button
//                 className="cancel-btn"
//                 onClick={() => {
//                   setShowAddModal(false);
//                   setNewProperty({ ...initialPropertyForm });
//                   setSelectedNotice(null);

//                   if (noticeInputRef.current) {
//                     noticeInputRef.current.value = '';
//                   }
//                 }}
//                 disabled={loading}
//               >
//                 Cancel
//               </button>

//               <button
//                 className="submit-btn"
//                 onClick={handleAddProperty}
//                 disabled={loading}
//               >
//                 {loading ? 'Adding Property...' : 'Add Property'}
//               </button>

//             </div>

//           </div>
//         </div>

//       )}

//       {/* EDIT PROPERTY MODAL */}
//       {showEditModal && editingProperty && (

//         <div
//           className="modal-overlay"
//           onClick={() => {
//             if (!loading) {
//               setShowEditModal(false);
//               setEditingProperty(null);
//               setEditSelectedNotice(null);
//             }
//           }}
//         >
//           <div
//             className="modal-content property-form-modal"
//             onClick={(e) => e.stopPropagation()}
//           >

//             <div className="property-form-heading">
//               <div>
//                 <h2>Edit Property</h2>
//                 <p>Update the property information and auction schedule.</p>
//               </div>

//               <button
//                 type="button"
//                 className="modal-close-btn"
//                 onClick={() => {
//                   setShowEditModal(false);
//                   setEditingProperty(null);
//                   setEditSelectedNotice(null);
//                 }}
//                 disabled={loading}
//                 aria-label="Close edit property form"
//               >
//                 ×
//               </button>
//             </div>

//             <div className="property-form-section">
//               <h3>Property Information</h3>

//               {/* PROPERTY ADDRESS */}
//               <div className="form-group">
//                 <label htmlFor="edit-property-address">
//                   Property Address <span className="required-mark">*</span>
//                 </label>

//                 <input
//                   id="edit-property-address"
//                   type="text"
//                   value={editingProperty.property_address}
//                   onChange={(e) =>
//                     setEditingProperty({
//                       ...editingProperty,
//                       property_address: e.target.value
//                     })
//                   }
//                   maxLength={500}
//                 />
//               </div>

//               {/* AREA */}
//               <div className="form-group">
//                 <label htmlFor="edit-property-area">
//                   Area (in sq. ft.) <span className="required-mark">*</span>
//                 </label>

//                 <input
//                   id="edit-property-area"
//                   type="number"
//                   min="0.01"
//                   step="0.01"
//                   value={editingProperty.area_sqft ?? ''}
//                   onChange={(e) =>
//                     setEditingProperty({
//                       ...editingProperty,
//                       area_sqft: e.target.value === ''
//                         ? null
//                         : Number(e.target.value)
//                     })
//                   }
//                 />
//               </div>

//               {/* STARTING BID */}
//               <div className="form-group">
//                 <label htmlFor="edit-starting-bid">
//                   Starting Bid (₹) <span className="required-mark">*</span>
//                 </label>

//                 <input
//                   id="edit-starting-bid"
//                   type="number"
//                   min="0.01"
//                   step="0.01"
//                   value={editingProperty.starting_bid}
//                   onChange={(e) =>
//                     setEditingProperty({
//                       ...editingProperty,
//                       starting_bid: Number(e.target.value)
//                     })
//                   }
//                 />
//               </div>
//             </div>

//             {/* EDIT AUCTION SCHEDULE */}
//             <div className="property-form-section">
//               <h3>Auction Schedule</h3>

//               <p className="form-section-description">
//                 You can change the auction schedule whenever required.
//               </p>

//               <div className="auction-date-grid">

//                 <div className="form-group">
//                   <label htmlFor="edit-auction-start">
//                     Auction Starting Date &amp; Time{' '}
//                     <span className="required-mark">*</span>
//                   </label>

//                   <input
//                     id="edit-auction-start"
//                     type="datetime-local"
//                     value={toLocalDateTime(editingProperty.auction_start_date)}
//                     onChange={(e) =>
//                       setEditingProperty({
//                         ...editingProperty,
//                         auction_start_date: e.target.value
//                           ? toISOString(e.target.value)
//                           : null
//                       })
//                     }
//                   />
//                 </div>

//                 <div className="form-group">
//                   <label htmlFor="edit-auction-end">
//                     Auction Ending Date &amp; Time{' '}
//                     <span className="required-mark">*</span>
//                   </label>

//                   <input
//                     id="edit-auction-end"
//                     type="datetime-local"
//                     value={toLocalDateTime(editingProperty.auction_end_date)}
//                     onChange={(e) =>
//                       setEditingProperty({
//                         ...editingProperty,
//                         auction_end_date: e.target.value
//                           ? toISOString(e.target.value)
//                           : null
//                       })
//                     }
//                   />
//                 </div>

//               </div>

//               <div className="auction-info-note">
//                 <span>ⓘ</span>
//                 Changes to the auction schedule will affect when users can
//                 place bids.
//               </div>
//             </div>

//             {/* EDIT NOTICE SELECTION */}
//             <div className="property-form-section">
//               <h3>Important Notice</h3>

//               <p className="form-section-description">
//                 Select a notice document if required.
//               </p>

//               <input
//                 ref={editNoticeInputRef}
//                 type="file"
//                 accept=".pdf,.doc,.docx"
//                 className="notice-hidden-input"
//                 onChange={(e) => handleNoticeSelection(e, true)}
//               />

//               <div className="notice-upload-area">
//                 <div className="notice-upload-icon">📄</div>

//                 <div className="notice-upload-details">
//                   <strong>
//                     {editSelectedNotice
//                       ? editSelectedNotice.name
//                       : 'Choose Important Notice'}
//                   </strong>

//                   <span>
//                     {editSelectedNotice
//                       ? `${(editSelectedNotice.size / 1024 / 1024).toFixed(2)} MB · Selected locally`
//                       : 'PDF, DOC or DOCX · Maximum 10 MB'}
//                   </span>
//                 </div>

//                 <button
//                   type="button"
//                   className="notice-select-btn"
//                   onClick={() => editNoticeInputRef.current?.click()}
//                 >
//                   Choose File
//                 </button>
//               </div>

//               <p className="notice-upload-disclaimer">
//                 File selection only. No document is uploaded or saved.
//               </p>
//             </div>

//             {/* BUTTONS */}
//             <div className="modal-actions">

//               <button
//                 className="cancel-btn"
//                 onClick={() => {
//                   setShowEditModal(false);
//                   setEditingProperty(null);
//                   setEditSelectedNotice(null);
//                 }}
//                 disabled={loading}
//               >
//                 Cancel
//               </button>

//               <button
//                 className="submit-btn"
//                 onClick={handleEditProperty}
//                 disabled={loading}
//               >
//                 {loading ? 'Updating Property...' : 'Save Changes'}
//               </button>

//             </div>

//           </div>
//         </div>

//       )}

//     </>
//   );
// };

// export default AdminDashboard;




















import { useState, useEffect, useRef, useMemo } from 'react';
import PropertyCard from '../components/PropertyCard';
import { toast } from 'react-toastify';
import { useAuth } from '../context/AuthContext';
type Property = {
  id: number;
  property_address: string;
  area_sqft: number | null;
  property_name?: string | null;
  location?: string | null;
  starting_bid: number;
  current_bid: number | null;
  auction_start_date: string | null;
  auction_end_date: string | null;
  bidder_count: number;
  has_document?: boolean;
  is_active: boolean;
  created_by?: number;
  created_at?: string;
  updated_at?: string | null;
  
};

type PropertyForm = {
  property_address: string;
  area_sqft: string;
  starting_bid: string;
  auction_start_date: string;
  auction_end_date: string;
};

const initialPropertyForm: PropertyForm = {
  property_address: '',
  area_sqft: '',
  starting_bid: '',
  auction_start_date: '',
  auction_end_date: ''
};

// Convert a local datetime input into a timezone-aware ISO timestamp.
const toISOString = (value: string): string => {
  return new Date(value).toISOString();
};

// Convert a server ISO timestamp into the format required by
// an HTML datetime-local input, using the admin's local timezone.
const toLocalDateTime = (value: string | null | undefined): string => {
  if (!value) return '';

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return '';

  const offset = date.getTimezoneOffset() * 60000;

  return new Date(date.getTime() - offset)
    .toISOString()
    .slice(0, 16);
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
const AdminDashboard = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(false);
  const [propertiesLoading, setPropertiesLoading] = useState(true);

  const [newProperty, setNewProperty] = useState<PropertyForm>({
    ...initialPropertyForm
  });

  const [selectedNotice, setSelectedNotice] = useState<File | null>(null);
  const [editSelectedNotice, setEditSelectedNotice] = useState<File | null>(null);

  const noticeInputRef = useRef<HTMLInputElement>(null);
  const editNoticeInputRef = useRef<HTMLInputElement>(null);

  const { user } = useAuth();
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8001';

  // Fetch properties on load
  useEffect(() => {
    fetchProperties();
  }, []);

  const fetchProperties = async () => {
    try {
      const response = await fetch(`${API_URL}/api/properties/`);

      if (!response.ok) {
        throw new Error('Failed to fetch properties');
      }

      const data = await response.json();
      setProperties(data);

    } catch (error) {
      console.error('Error fetching properties:', error);
      toast.error('Unable to load properties. Please refresh the page.');
    } finally {
      setPropertiesLoading(false);
    }
  };

  // Validate the property form before submitting.
  const validatePropertyForm = (form: PropertyForm): boolean => {
    if (!form.property_address.trim()) {
      toast.error('Please enter the complete property address.');
      return false;
    }

    if (!form.area_sqft.trim()) {
      toast.error('Please enter the property area in square feet.');
      return false;
    }

    const area = Number(form.area_sqft);

    if (!Number.isFinite(area) || area <= 0) {
      toast.error('Please enter a valid property area greater than zero.');
      return false;
    }

    if (!form.starting_bid.trim()) {
      toast.error('Please enter the starting bid amount.');
      return false;
    }

    const startingBid = Number(form.starting_bid);

    if (!Number.isFinite(startingBid) || startingBid <= 0) {
      toast.error('Please enter a valid starting bid amount.');
      return false;
    }

    if (!form.auction_start_date || !form.auction_end_date) {
      toast.error('Please select both auction starting and ending dates.');
      return false;
    }

    const startDate = new Date(form.auction_start_date);
    const endDate = new Date(form.auction_end_date);

    if (
      Number.isNaN(startDate.getTime()) ||
      Number.isNaN(endDate.getTime())
    ) {
      toast.error('Please enter valid auction dates and times.');
      return false;
    }

    if (endDate <= startDate) {
      toast.error('Auction ending date and time must be later than the starting date and time.');
      return false;
    }

    return true;
  };
  const computeFileSha256 = async (file: File): Promise<string> => {
    const buffer = await file.arrayBuffer();
    const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  };

  const uploadPropertyDocument = async (propertyId: number, file: File) => {
    if (!user?.email) {
      throw new Error('Admin email missing. Please log in again.');
    }

    const fileHash = await computeFileSha256(file);
    const headers = {
      'Content-Type': 'application/json',
      'X-User-Email': user.email,
    };

    // 1. Request presigned PUT URL
    const urlRes = await fetch(
      `${API_URL}/api/properties/${propertyId}/document/upload-url`,
      {
        method: 'POST',
        headers,
        body: JSON.stringify({
          file_name: file.name,
          content_type: 'application/pdf',
          file_size_bytes: file.size,
          access_level: 'authenticated',
        }),
      }
    );
    if (!urlRes.ok) {
      const err = await urlRes.json().catch(() => ({}));
      throw new Error(err.detail || 'Failed to generate upload URL.');
    }
    const { upload_url, storage_key } = await urlRes.json();

    // 2. Direct PUT to Neon Object Storage
    const putRes = await fetch(upload_url, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/pdf' },
      body: file,
    });
    if (!putRes.ok) {
      throw new Error('Direct upload to Neon Object Storage failed.');
    }

    // 3. Confirm metadata in Postgres
    const confirmRes = await fetch(
      `${API_URL}/api/properties/${propertyId}/document/confirm`,
      {
        method: 'POST',
        headers,
        body: JSON.stringify({
          storage_key,
          file_name: file.name,
          content_type: 'application/pdf',
          file_size_bytes: file.size,
          file_hash: fileHash,
          access_level: 'authenticated',
        }),
      }
    );
    if (!confirmRes.ok) {
      const err = await confirmRes.json().catch(() => ({}));
      throw new Error(err.detail || 'Failed to save document metadata.');
    }
  };



  // ADD PROPERTY
  const handleAddProperty = async () => {
    if (!validatePropertyForm(newProperty)) return;

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/properties/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          property_address: newProperty.property_address.trim(),
          area_sqft: Number(newProperty.area_sqft),
          starting_bid: Number(newProperty.starting_bid),
          auction_start_date: toISOString(newProperty.auction_start_date),
          auction_end_date: toISOString(newProperty.auction_end_date)
        }),
      });

      if (response.ok) {
        const createdProperty = await response.json();

        if (selectedNotice) {
          try {
            await uploadPropertyDocument(createdProperty.id, selectedNotice);
            toast.success('Property and PDF document uploaded successfully!');
          } catch (docErr: any) {
            console.error('Document upload error:', docErr);
            toast.warning(
              `Property added, but document upload failed: ${docErr.message}`
            );
          }
        } else {
          toast.success('Property added successfully!');
        }

        await fetchProperties();

        setShowAddModal(false);
        setNewProperty({ ...initialPropertyForm });
        setSelectedNotice(null);

        if (noticeInputRef.current) {
          noticeInputRef.current.value = '';
        }
      } else {
        const error = await response.json();

        console.error('Add Property API Error:', error);

        const errorMessage =
          typeof error.detail === 'string'
            ? error.detail
            : JSON.stringify(error.detail || error, null, 2);

        toast.error(errorMessage || 'Failed to add property.');
      }

    } catch (error) {
      console.error('Error adding property:', error);
      toast.error('Network error. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  // DELETE PROPERTY
  const handleDeleteProperty = async (id: number) => {
    if (!confirm('Are you sure you want to delete this property?')) return;

    try {
      const response = await fetch(`${API_URL}/api/properties/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        await fetchProperties();
        toast.success('Property deleted successfully!');
      } else {
        const error = await response.json();
        toast.error(error.detail || 'Failed to delete property.');
      }

    } catch (error) {
      console.error('Error deleting property:', error);
      toast.error('Network error. Please try again.');
    }
  };

  // Open the edit modal with the selected property's existing details.
  const openEditModal = (id: number) => {
    const prop = properties.find(p => p.id === id);

    if (!prop) {
      toast.error('Property details could not be found.');
      return;
    }

    setEditingProperty({
      ...prop,
      property_address: prop.property_address || prop.property_name || '',
      area_sqft: prop.area_sqft ?? null,
      auction_start_date: prop.auction_start_date || null,
      auction_end_date: prop.auction_end_date || null
    });

    setEditSelectedNotice(null);

    if (editNoticeInputRef.current) {
      editNoticeInputRef.current.value = '';
    }

    setShowEditModal(true);
  };

  // EDIT PROPERTY
  const handleEditProperty = async () => {
    if (!editingProperty) return;

    if (!editingProperty.property_address.trim()) {
      toast.error('Please enter the complete property address.');
      return;
    }

    if (
      editingProperty.area_sqft === null ||
      !Number.isFinite(Number(editingProperty.area_sqft)) ||
      Number(editingProperty.area_sqft) <= 0
    ) {
      toast.error('Please enter a valid property area greater than zero.');
      return;
    }

    if (
      !Number.isFinite(editingProperty.starting_bid) ||
      editingProperty.starting_bid <= 0
    ) {
      toast.error('Please enter a valid starting bid amount.');
      return;
    }

    if (
      !editingProperty.auction_start_date ||
      !editingProperty.auction_end_date
    ) {
      toast.error('Please configure both auction starting and ending dates.');
      return;
    }

    const startDate = new Date(editingProperty.auction_start_date);
    const endDate = new Date(editingProperty.auction_end_date);

    if (
      Number.isNaN(startDate.getTime()) ||
      Number.isNaN(endDate.getTime()) ||
      endDate <= startDate
    ) {
      toast.error('Auction ending date and time must be later than the starting date and time.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/api/properties/${editingProperty.id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            property_address: editingProperty.property_address.trim(),
            area_sqft: Number(editingProperty.area_sqft),
            starting_bid: Number(editingProperty.starting_bid),
            auction_start_date: toISOString(editingProperty.auction_start_date),
            auction_end_date: toISOString(editingProperty.auction_end_date)
          }),
        }
      );

      if (response.ok) {
        if (editSelectedNotice) {
          try {
            await uploadPropertyDocument(editingProperty.id, editSelectedNotice);
            toast.success('Property and PDF document updated successfully!');
          } catch (docErr: any) {
            console.error('Document upload error:', docErr);
            toast.warning(
              `Property updated, but document upload failed: ${docErr.message}`
            );
          }
        } else {
          toast.success('Property details updated successfully!');
        }

        await fetchProperties();

        setShowEditModal(false);
        setEditingProperty(null);
        setEditSelectedNotice(null);

        if (editNoticeInputRef.current) {
          editNoticeInputRef.current.value = '';
        }
      } else {
        const error = await response.json();

        const errorMessage =
          typeof error.detail === 'string'
            ? error.detail
            : JSON.stringify(error.detail || error, null, 2);

        toast.error(errorMessage || 'Failed to update property.');
      }

    } catch (error) {
      console.error('Error updating property:', error);
      toast.error('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // VIEW BIDDERS
  const handleViewBidders = async (id: number) => {
    try {
      const response = await fetch(
        `${API_URL}/api/properties/${id}/bidders`
      );

      if (!response.ok) {
        throw new Error('Failed to fetch bidders');
      }

      const bidders = await response.json();

      if (bidders.length === 0) {
        toast.error('No bidders yet for this property.');
        return;
      }

      const bidderList = bidders.map(
        (b: any, i: number) =>
          `${i + 1}. ${b.user_name} - ₹${b.bid_amount.toLocaleString()}`
      ).join('\n');

      toast.info(`📋 Bidders for Property #${id}:\n\n${bidderList}`);

    } catch (error) {
      console.error('Error fetching bidders:', error);
      toast.error('Error fetching bidders. Please try again.');
    }
  };


  // VIEW DOCUMENT
  const handleViewDocument = async (propertyId: number) => {
    if (!user?.email) {
      toast.error('Please sign in to view property documents.');
      return;
    }

    try {
      const response = await fetch(
        `${API_URL}/api/properties/${propertyId}/document/view-url`,
        {
          headers: {
            'X-User-Email': user.email,
          },
        }
      );

      if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        toast.error(error.detail || 'Unable to open document.');
        return;
      }

      const data: { download_url: string } = await response.json();
      window.open(data.download_url, '_blank', 'noopener,noreferrer');
    } catch (error) {
      console.error('Error fetching document URL:', error);
      toast.error('Network error while opening document.');
    }
  };

  // Handle notice file selection.
  // This only selects the file locally; it does not upload it.
  const handleNoticeSelection = (
    event: React.ChangeEvent<HTMLInputElement>,
    isEdit: boolean = false
  ) => {
    const file = event.target.files?.[0] || null;

    if (!file) return;

    const allowedExtensions = /\.pdf$/i;

    if (!allowedExtensions.test(file.name)) {
      toast.error('Please select a PDF document (.pdf).');
      event.target.value = '';
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast.error('The selected document must be 10 MB or smaller.');
      event.target.value = '';
      return;
    }

    if (isEdit) {
      setEditSelectedNotice(file);
    } else {
      setSelectedNotice(file);
    }
  };
  const sortedProperties = useMemo(
    () => sortPropertiesByAuctionPriority(properties),
    [properties]
  );
  return (
    <>
      <div className="admin-dashboard">
        <div className="admin-dashboard-container">

          {/* HEADER */}
          <div className="admin-dashboard-header">
            <h1>Admin Dashboard</h1>

            <button
              className="add-property-btn"
              onClick={() => setShowAddModal(true)}
            >
              + Add Property
            </button>
          </div>

          {/* PROPERTY GRID */}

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
                <div className="empty-property-icon">🏠</div>
                <p className="empty-message">No properties yet</p>
                <p className="empty-sub-message">
                  Click the "Add Property" button to list your first property.
                </p>
              </div>
            </div>

          ) : (
            <div className="property-grid">
              {sortedProperties.map((property) => (
                <PropertyCard
                  key={property.id}
                  id={property.id}
                  propertyName={
                    property.property_address || property.property_name || 'Property'
                  }
                  location={
                    property.area_sqft !== null && property.area_sqft !== undefined
                      ? `${property.area_sqft.toLocaleString()} sq. ft.`
                      : property.location || 'Area not specified'
                  }
                  auctionStartDate={property.auction_start_date}
                  auctionEndDate={property.auction_end_date}
                  startingBid={property.starting_bid}
                  currentBid={property.current_bid ?? property.starting_bid}
                  bidders={property.bidder_count}
                  isAdmin={true}
                  hasDocument={Boolean(property.has_document)}
                  onDelete={handleDeleteProperty}
                  onEdit={openEditModal}
                  onViewBidders={handleViewBidders}
                  onViewDocument={handleViewDocument}
                />
              ))}
            </div>

          )}

        </div>
      </div>

      {/* ADD PROPERTY MODAL */}
      {showAddModal && (

        <div
          className="modal-overlay"
          onClick={() => {
            if (!loading) {
              setShowAddModal(false);
              setSelectedNotice(null);
            }
          }}
        >
          <div
            className="modal-content property-form-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="property-form-heading">
              <div>
                <h2>Add New Property</h2>
                <p>Enter the property information and auction schedule.</p>
              </div>

              <button
                type="button"
                className="modal-close-btn"
                onClick={() => {
                  setShowAddModal(false);
                  setSelectedNotice(null);
                }}
                disabled={loading}
                aria-label="Close add property form"
              >
                ×
              </button>
            </div>

            <div className="property-form-section">
              <h3>Property Information</h3>

              {/* PROPERTY ADDRESS */}
              <div className="form-group">
                <label htmlFor="property-address">
                  Property Address <span className="required-mark">*</span>
                </label>
                <input
                  id="property-address"
                  type="text"
                  placeholder="Enter complete property address"
                  value={newProperty.property_address}
                  onChange={(e) =>
                    setNewProperty({
                      ...newProperty,
                      property_address: e.target.value
                    })
                  }
                  maxLength={500}
                />
              </div>

              {/* AREA */}
              <div className="form-group">
                <label htmlFor="property-area">
                  Area (in sq. ft.) <span className="required-mark">*</span>
                </label>

                <input
                  id="property-area"
                  type="number"
                  min="0.01"
                  step="0.01"
                  placeholder="Enter property area in square feet"
                  value={newProperty.area_sqft}
                  onChange={(e) =>
                    setNewProperty({
                      ...newProperty,
                      area_sqft: e.target.value
                    })
                  }
                />
              </div>

              {/* STARTING BID */}
              <div className="form-group">
                <label htmlFor="starting-bid">
                  Starting Bid (₹) <span className="required-mark">*</span>
                </label>

                <input
                  id="starting-bid"
                  type="number"
                  min="0.01"
                  step="0.01"
                  placeholder="Enter starting bid amount"
                  value={newProperty.starting_bid}
                  onChange={(e) =>
                    setNewProperty({
                      ...newProperty,
                      starting_bid: e.target.value
                    })
                  }
                />
              </div>
            </div>

            {/* AUCTION SCHEDULE */}
            <div className="property-form-section">
              <h3>Auction Schedule</h3>

              <p className="form-section-description">
                Set the period during which users will be allowed to place bids.
              </p>

              <div className="auction-date-grid">

                <div className="form-group">
                  <label htmlFor="auction-start">
                    Auction Starting Date &amp; Time{' '}
                    <span className="required-mark">*</span>
                  </label>

                  <input
                    id="auction-start"
                    type="datetime-local"
                    value={newProperty.auction_start_date}
                    onChange={(e) =>
                      setNewProperty({
                        ...newProperty,
                        auction_start_date: e.target.value
                      })
                    }
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="auction-end">
                    Auction Ending Date &amp; Time{' '}
                    <span className="required-mark">*</span>
                  </label>

                  <input
                    id="auction-end"
                    type="datetime-local"
                    min={newProperty.auction_start_date || undefined}
                    value={newProperty.auction_end_date}
                    onChange={(e) =>
                      setNewProperty({
                        ...newProperty,
                        auction_end_date: e.target.value
                      })
                    }
                  />
                </div>

              </div>

              <div className="auction-info-note">
                <span>ⓘ</span>
                Bidding will only be permitted between the configured starting
                and ending date and time.
              </div>
            </div>

            {/* IMPORTANT NOTICE */}
            <div className="property-form-section">
              <h3>Important Notice</h3>

              <p className="form-section-description">
                Select an official notice document for this property.
              </p>

              <input
                ref={noticeInputRef}
                type="file"
                accept=".pdf,.doc,.docx"
                className="notice-hidden-input"
                onChange={(e) => handleNoticeSelection(e)}
              />

              <div className="notice-upload-area">
                <div className="notice-upload-icon">📄</div>

                <div className="notice-upload-details">
                  <strong>
                    {selectedNotice
                      ? selectedNotice.name
                      : 'Choose Important Notice'}
                  </strong>

                  <span>
                    {selectedNotice
                      ? `${(selectedNotice.size / 1024 / 1024).toFixed(2)} MB · Selected locally`
                      : 'PDF, DOC or DOCX · Maximum 10 MB'}
                  </span>
                </div>

                <button
                  type="button"
                  className="notice-select-btn"
                  onClick={() => noticeInputRef.current?.click()}
                >
                  {selectedNotice ? 'Change File' : 'Choose File'}
                </button>
              </div>

              <p className="notice-upload-disclaimer">
                The document is only selected on this screen. It will not be
                uploaded or saved at this stage.
              </p>
            </div>

            {/* BUTTONS */}
            <div className="modal-actions">

              <button
                className="cancel-btn"
                onClick={() => {
                  setShowAddModal(false);
                  setNewProperty({ ...initialPropertyForm });
                  setSelectedNotice(null);

                  if (noticeInputRef.current) {
                    noticeInputRef.current.value = '';
                  }
                }}
                disabled={loading}
              >
                Cancel
              </button>

              <button
                className="submit-btn"
                onClick={handleAddProperty}
                disabled={loading}
              >
                {loading ? 'Adding Property...' : 'Add Property'}
              </button>

            </div>

          </div>
        </div>

      )}

      {/* EDIT PROPERTY MODAL */}
      {showEditModal && editingProperty && (

        <div
          className="modal-overlay"
          onClick={() => {
            if (!loading) {
              setShowEditModal(false);
              setEditingProperty(null);
              setEditSelectedNotice(null);
            }
          }}
        >
          <div
            className="modal-content property-form-modal"
            onClick={(e) => e.stopPropagation()}
          >

            <div className="property-form-heading">
              <div>
                <h2>Edit Property</h2>
                <p>Update the property information and auction schedule.</p>
              </div>

              <button
                type="button"
                className="modal-close-btn"
                onClick={() => {
                  setShowEditModal(false);
                  setEditingProperty(null);
                  setEditSelectedNotice(null);
                }}
                disabled={loading}
                aria-label="Close edit property form"
              >
                ×
              </button>
            </div>

            <div className="property-form-section">
              <h3>Property Information</h3>

              {/* PROPERTY ADDRESS */}
              <div className="form-group">
                <label htmlFor="edit-property-address">
                  Property Address <span className="required-mark">*</span>
                </label>

                <input
                  id="edit-property-address"
                  type="text"
                  value={editingProperty.property_address}
                  onChange={(e) =>
                    setEditingProperty({
                      ...editingProperty,
                      property_address: e.target.value
                    })
                  }
                  maxLength={500}
                />
              </div>

              {/* AREA */}
              <div className="form-group">
                <label htmlFor="edit-property-area">
                  Area (in sq. ft.) <span className="required-mark">*</span>
                </label>

                <input
                  id="edit-property-area"
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={editingProperty.area_sqft ?? ''}
                  onChange={(e) =>
                    setEditingProperty({
                      ...editingProperty,
                      area_sqft: e.target.value === ''
                        ? null
                        : Number(e.target.value)
                    })
                  }
                />
              </div>

              {/* STARTING BID */}
              <div className="form-group">
                <label htmlFor="edit-starting-bid">
                  Starting Bid (₹) <span className="required-mark">*</span>
                </label>

                <input
                  id="edit-starting-bid"
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={editingProperty.starting_bid}
                  onChange={(e) =>
                    setEditingProperty({
                      ...editingProperty,
                      starting_bid: Number(e.target.value)
                    })
                  }
                />
              </div>
            </div>

            {/* EDIT AUCTION SCHEDULE */}
            <div className="property-form-section">
              <h3>Auction Schedule</h3>

              <p className="form-section-description">
                You can change the auction schedule whenever required.
              </p>

              <div className="auction-date-grid">

                <div className="form-group">
                  <label htmlFor="edit-auction-start">
                    Auction Starting Date &amp; Time{' '}
                    <span className="required-mark">*</span>
                  </label>

                  <input
                    id="edit-auction-start"
                    type="datetime-local"
                    value={toLocalDateTime(editingProperty.auction_start_date)}
                    onChange={(e) =>
                      setEditingProperty({
                        ...editingProperty,
                        auction_start_date: e.target.value
                          ? toISOString(e.target.value)
                          : null
                      })
                    }
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="edit-auction-end">
                    Auction Ending Date &amp; Time{' '}
                    <span className="required-mark">*</span>
                  </label>

                  <input
                    id="edit-auction-end"
                    type="datetime-local"
                    value={toLocalDateTime(editingProperty.auction_end_date)}
                    onChange={(e) =>
                      setEditingProperty({
                        ...editingProperty,
                        auction_end_date: e.target.value
                          ? toISOString(e.target.value)
                          : null
                      })
                    }
                  />
                </div>

              </div>

              <div className="auction-info-note">
                <span>ⓘ</span>
                Changes to the auction schedule will affect when users can
                place bids.
              </div>
            </div>

            {/* EDIT NOTICE SELECTION */}
            <div className="property-form-section">
              <h3>Important Notice</h3>

              <p className="form-section-description">
                Select a notice document if required.
              </p>

              <input
                ref={editNoticeInputRef}
                type="file"
                accept=".pdf,.doc,.docx"
                className="notice-hidden-input"
                onChange={(e) => handleNoticeSelection(e, true)}
              />

              <div className="notice-upload-area">
                <div className="notice-upload-icon">📄</div>

                <div className="notice-upload-details">
                  <strong>
                    {editSelectedNotice
                      ? editSelectedNotice.name
                      : 'Choose Important Notice'}
                  </strong>

                  <span>
                    {editSelectedNotice
                      ? `${(editSelectedNotice.size / 1024 / 1024).toFixed(2)} MB · Selected locally`
                      : 'PDF, DOC or DOCX · Maximum 10 MB'}
                  </span>
                </div>

                <button
                  type="button"
                  className="notice-select-btn"
                  onClick={() => editNoticeInputRef.current?.click()}
                >
                  Choose File
                </button>
              </div>

              <p className="notice-upload-disclaimer">
                File selection only. No document is uploaded or saved.
              </p>
            </div>

            {/* BUTTONS */}
            <div className="modal-actions">

              <button
                className="cancel-btn"
                onClick={() => {
                  setShowEditModal(false);
                  setEditingProperty(null);
                  setEditSelectedNotice(null);
                }}
                disabled={loading}
              >
                Cancel
              </button>

              <button
                className="submit-btn"
                onClick={handleEditProperty}
                disabled={loading}
              >
                {loading ? 'Updating Property...' : 'Save Changes'}
              </button>

            </div>

          </div>
        </div>

      )}

    </>
  );
};

export default AdminDashboard;