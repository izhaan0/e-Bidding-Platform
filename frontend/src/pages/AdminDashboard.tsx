

// import { useState, useEffect } from 'react';
// import PropertyCard from '../components/PropertyCard';

// type Property = {
//   id: number;
//   property_name: string;
//   location: string;
//   starting_bid: number;
//   current_bid: number;
//   bidder_count: number;
//   is_active: boolean;
// };

// const AdminDashboard = () => {
//   const [properties, setProperties] = useState<Property[]>([]);
//   const [showAddModal, setShowAddModal] = useState(false);
//   const [showEditModal, setShowEditModal] = useState(false);
//   const [editingProperty, setEditingProperty] = useState<Property | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [propertiesLoading, setPropertiesLoading] = useState(true);

//   const [newProperty, setNewProperty] = useState({
//     property_name: '',
//     location: '',
//     starting_bid: '',
//   });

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

//     } finally {
//       setPropertiesLoading(false);
//     }
//   };

//   // ADD PROPERTY
//   const handleAddProperty = async () => {

//     // Validate required fields
//     if (
//       !newProperty.property_name.trim() ||
//       !newProperty.location.trim() ||
//       !newProperty.starting_bid.trim()
//     ) {
//       alert('Please fill Property Name, Location and Starting Bid.');
//       return;
//     }

//     const startingBid = parseFloat(newProperty.starting_bid);

//     if (!Number.isFinite(startingBid) || startingBid <= 0) {
//       alert('Please enter a valid Starting Bid amount.');
//       return;
//     }

//     setLoading(true);

//     try {
//       const response = await fetch(`${API_URL}/api/properties/`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           property_name: newProperty.property_name.trim(),
//           location: newProperty.location.trim(),
//           starting_bid: startingBid,
//         }),
//       });

//       if (response.ok) {

//         await fetchProperties();

//         setShowAddModal(false);

//         setNewProperty({
//           property_name: '',
//           location: '',
//           starting_bid: '',
//         });

//         alert('Property added successfully!');

//       // } else {
//       //   const error = await response.json();
//       //   alert(error.detail || 'Failed to add property');
//     }else {
//         const error = await response.json();

//         console.error('Add Property API Error:', error);

//         const errorMessage =
//           typeof error.detail === 'string'
//             ? error.detail
//             : JSON.stringify(error.detail || error, null, 2);

//         alert(errorMessage || 'Failed to add property');
//       }

//     } catch (error) {
//       console.error('Error adding property:', error);
//       alert('Network error. Please try again.');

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
//         alert('Failed to delete property');
//       }

//     } catch (error) {
//       console.error('Error deleting property:', error);
//       alert('Network error. Please try again.');
//     }
//   };

//   // EDIT PROPERTY
//   const handleEditProperty = async () => {

//     if (!editingProperty) return;

//     if (
//       !editingProperty.property_name.trim() ||
//       !editingProperty.location.trim()
//     ) {
//       alert('Please fill all fields');
//       return;
//     }

//     if (
//       !Number.isFinite(editingProperty.starting_bid) ||
//       editingProperty.starting_bid <= 0
//     ) {
//       alert('Please enter a valid Starting Bid amount.');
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
//             property_name: editingProperty.property_name,
//             location: editingProperty.location,
//             starting_bid: editingProperty.starting_bid,
//           }),
//         }
//       );

//       if (response.ok) {
//         await fetchProperties();

//         setShowEditModal(false);
//         setEditingProperty(null);

//         alert('Property updated successfully!');

//       } else {
//         alert('Failed to update property');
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
//       alert('Error fetching bidders');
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
//                   propertyName={property.property_name}
//                   location={property.location}
//                   images={[]}
//                   startingBid={property.starting_bid}
//                   currentBid={property.current_bid}
//                   bidders={property.bidder_count}
//                   isAdmin={true}
//                   onDelete={handleDeleteProperty}
//                   onEdit={(id) => {
//                     const prop = properties.find(p => p.id === id);

//                     if (prop) {
//                       setEditingProperty(prop);
//                       setShowEditModal(true);
//                     }
//                   }}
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
//           onClick={() => setShowAddModal(false)}
//         >
//           <div
//             className="modal-content"
//             onClick={(e) => e.stopPropagation()}
//           >

//             <h2>Add New Property</h2>

//             {/* PROPERTY NAME */}
//             <div className="form-group">
//               <label>Property Name</label>

//               <input
//                 type="text"
//                 placeholder="Enter property name"
//                 value={newProperty.property_name}
//                 onChange={(e) =>
//                   setNewProperty({
//                     ...newProperty,
//                     property_name: e.target.value,
//                   })
//                 }
//               />
//             </div>

//             {/* LOCATION */}
//             <div className="form-group">
//               <label>Location</label>

//               <input
//                 type="text"
//                 placeholder="Enter property location"
//                 value={newProperty.location}
//                 onChange={(e) =>
//                   setNewProperty({
//                     ...newProperty,
//                     location: e.target.value,
//                   })
//                 }
//               />
//             </div>

//             {/* STARTING BID */}
//             <div className="form-group">
//               <label>Starting Bid (₹)</label>

//               <input
//                 type="number"
//                 min="1"
//                 placeholder="Enter starting bid amount"
//                 value={newProperty.starting_bid}
//                 onChange={(e) =>
//                   setNewProperty({
//                     ...newProperty,
//                     starting_bid: e.target.value,
//                   })
//                 }
//               />
//             </div>
//             {/* BUTTONS */}
//             <div className="modal-actions">

//               <button
//                 className="cancel-btn"
//                 onClick={() => setShowAddModal(false)}
//               >
//                 Cancel
//               </button>

//               <button
//                 className="submit-btn"
//                 onClick={handleAddProperty}
//                 disabled={loading}
//               >
//                 {loading ? 'Adding...' : 'Add Property'}
//               </button>

//             </div>

//           </div>
//         </div>

//       )}

//       {/* EDIT PROPERTY MODAL */}
//       {showEditModal && editingProperty && (

//         <div
//           className="modal-overlay"
//           onClick={() => setShowEditModal(false)}
//         >
//           <div
//             className="modal-content"
//             onClick={(e) => e.stopPropagation()}
//           >

//             <h2>Edit Property</h2>

//             {/* PROPERTY NAME */}
//             <div className="form-group">
//               <label>Property Name</label>

//               <input
//                 type="text"
//                 value={editingProperty.property_name}
//                 onChange={(e) =>
//                   setEditingProperty({
//                     ...editingProperty,
//                     property_name: e.target.value,
//                   })
//                 }
//               />
//             </div>

//             {/* LOCATION */}
//             <div className="form-group">
//               <label>Location</label>

//               <input
//                 type="text"
//                 value={editingProperty.location}
//                 onChange={(e) =>
//                   setEditingProperty({
//                     ...editingProperty,
//                     location: e.target.value,
//                   })
//                 }
//               />
//             </div>

//             {/* STARTING BID */}
//             <div className="form-group">
//               <label>Starting Bid (₹)</label>

//               <input
//                 type="number"
//                 min="1"
//                 value={editingProperty.starting_bid}
//                 onChange={(e) =>
//                   setEditingProperty({
//                     ...editingProperty,
//                     starting_bid: parseFloat(e.target.value),
//                   })
//                 }
//               />
//             </div>

//             {/* BUTTONS */}
//             <div className="modal-actions">

//               <button
//                 className="cancel-btn"
//                 onClick={() => setShowEditModal(false)}
//               >
//                 Cancel
//               </button>

//               <button
//                 className="submit-btn"
//                 onClick={handleEditProperty}
//                 disabled={loading}
//               >
//                 {loading ? 'Updating...' : 'Update Property'}
//               </button>

//             </div>

//           </div>
//         </div>

//       )}

//     </>
//   );
// };

// export default AdminDashboard;









import { useState, useEffect } from 'react';
import PropertyCard from '../components/PropertyCard';

type Property = {
  id: number;
  property_name: string;
  location: string;
  starting_bid: number;
  current_bid: number;
  bidder_count: number;
  is_active: boolean;
};

const AdminDashboard = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [loading, setLoading] = useState(false);
  const [propertiesLoading, setPropertiesLoading] = useState(true);

  const [newProperty, setNewProperty] = useState({
    property_name: '',
    location: '',
    starting_bid: '',
  });

  const API_URL = 'http://localhost:8001';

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

    } finally {
      setPropertiesLoading(false);
    }
  };

  // ADD PROPERTY
  const handleAddProperty = async () => {

    // Validate required fields
    if (
      !newProperty.property_name.trim() ||
      !newProperty.location.trim() ||
      !newProperty.starting_bid.trim()
    ) {
      alert('Please fill Property Name, Location and Starting Bid.');
      return;
    }

    const startingBid = parseFloat(newProperty.starting_bid);

    if (!Number.isFinite(startingBid) || startingBid <= 0) {
      alert('Please enter a valid Starting Bid amount.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/properties/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          property_name: newProperty.property_name.trim(),
          location: newProperty.location.trim(),
          starting_bid: startingBid,
        }),
      });

      if (response.ok) {

        await fetchProperties();

        setShowAddModal(false);

        setNewProperty({
          property_name: '',
          location: '',
          starting_bid: '',
        });

        alert('Property added successfully!');

      // } else {
      //   const error = await response.json();
      //   alert(error.detail || 'Failed to add property');
    }else {
        const error = await response.json();

        console.error('Add Property API Error:', error);

        const errorMessage =
          typeof error.detail === 'string'
            ? error.detail
            : JSON.stringify(error.detail || error, null, 2);

        alert(errorMessage || 'Failed to add property');
      }

    } catch (error) {
      console.error('Error adding property:', error);
      alert('Network error. Please try again.');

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
        alert('Property deleted successfully!');
      } else {
        alert('Failed to delete property');
      }

    } catch (error) {
      console.error('Error deleting property:', error);
      alert('Network error. Please try again.');
    }
  };

  // EDIT PROPERTY
  const handleEditProperty = async () => {

    if (!editingProperty) return;

    if (
      !editingProperty.property_name.trim() ||
      !editingProperty.location.trim()
    ) {
      alert('Please fill all fields');
      return;
    }

    if (
      !Number.isFinite(editingProperty.starting_bid) ||
      editingProperty.starting_bid <= 0
    ) {
      alert('Please enter a valid Starting Bid amount.');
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
            property_name: editingProperty.property_name,
            location: editingProperty.location,
            starting_bid: editingProperty.starting_bid,
          }),
        }
      );

      if (response.ok) {
        await fetchProperties();

        setShowEditModal(false);
        setEditingProperty(null);

        alert('Property updated successfully!');

      } else {
        alert('Failed to update property');
      }

    } catch (error) {
      console.error('Error updating property:', error);
      alert('Network error. Please try again.');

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

      const bidders = await response.json();

      if (bidders.length === 0) {
        alert('No bidders yet for this property.');
        return;
      }

      const bidderList = bidders.map(
        (b: any, i: number) =>
          `${i + 1}. ${b.user_name} - ₹${b.bid_amount.toLocaleString()}`
      ).join('\n');

      alert(`📋 Bidders for Property #${id}:\n\n${bidderList}`);

    } catch (error) {
      console.error('Error fetching bidders:', error);
      alert('Error fetching bidders');
    }
  };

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
              {properties.map((property) => (
                <PropertyCard
                  key={property.id}
                  id={property.id}
                  propertyName={property.property_name}
                  location={property.location}
                  images={[]}
                  startingBid={property.starting_bid}
                  currentBid={property.current_bid}
                  bidders={property.bidder_count}
                  isAdmin={true}
                  onDelete={handleDeleteProperty}
                  onEdit={(id) => {
                    const prop = properties.find(p => p.id === id);

                    if (prop) {
                      setEditingProperty(prop);
                      setShowEditModal(true);
                    }
                  }}
                  onViewBidders={handleViewBidders}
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
          onClick={() => setShowAddModal(false)}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >

            <h2>Add New Property</h2>

            {/* PROPERTY NAME */}
            <div className="form-group">
              <label>Property Name</label>

              <input
                type="text"
                placeholder="Enter property name"
                value={newProperty.property_name}
                onChange={(e) =>
                  setNewProperty({
                    ...newProperty,
                    property_name: e.target.value,
                  })
                }
              />
            </div>

            {/* LOCATION */}
            <div className="form-group">
              <label>Location</label>

              <input
                type="text"
                placeholder="Enter property location"
                value={newProperty.location}
                onChange={(e) =>
                  setNewProperty({
                    ...newProperty,
                    location: e.target.value,
                  })
                }
              />
            </div>

            {/* STARTING BID */}
            <div className="form-group">
              <label>Starting Bid (₹)</label>

              <input
                type="number"
                min="1"
                placeholder="Enter starting bid amount"
                value={newProperty.starting_bid}
                onChange={(e) =>
                  setNewProperty({
                    ...newProperty,
                    starting_bid: e.target.value,
                  })
                }
              />
            </div>
            
            {/* BUTTONS */}
            <div className="modal-actions">

              <button
                className="cancel-btn"
                onClick={() => setShowAddModal(false)}
              >
                Cancel
              </button>

              <button
                className="submit-btn"
                onClick={handleAddProperty}
                disabled={loading}
              >
                {loading ? 'Adding...' : 'Add Property'}
              </button>

            </div>

          </div>
        </div>

      )}

      {/* EDIT PROPERTY MODAL */}
      {showEditModal && editingProperty && (

        <div
          className="modal-overlay"
          onClick={() => setShowEditModal(false)}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >

            <h2>Edit Property</h2>

            {/* PROPERTY NAME */}
            <div className="form-group">
              <label>Property Name</label>

              <input
                type="text"
                value={editingProperty.property_name}
                onChange={(e) =>
                  setEditingProperty({
                    ...editingProperty,
                    property_name: e.target.value,
                  })
                }
              />
            </div>

            {/* LOCATION */}
            <div className="form-group">
              <label>Location</label>

              <input
                type="text"
                value={editingProperty.location}
                onChange={(e) =>
                  setEditingProperty({
                    ...editingProperty,
                    location: e.target.value,
                  })
                }
              />
            </div>

            {/* STARTING BID */}
            <div className="form-group">
              <label>Starting Bid (₹)</label>

              <input
                type="number"
                min="1"
                value={editingProperty.starting_bid}
                onChange={(e) =>
                  setEditingProperty({
                    ...editingProperty,
                    starting_bid: parseFloat(e.target.value),
                  })
                }
              />
            </div>

            {/* BUTTONS */}
            <div className="modal-actions">

              <button
                className="cancel-btn"
                onClick={() => setShowEditModal(false)}
              >
                Cancel
              </button>

              <button
                className="submit-btn"
                onClick={handleEditProperty}
                disabled={loading}
              >
                {loading ? 'Updating...' : 'Update Property'}
              </button>

            </div>

          </div>
        </div>

      )}

    </>
  );
};

export default AdminDashboard;






