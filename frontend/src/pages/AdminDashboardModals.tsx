// admindashboard1.tsx
import React from 'react';

export type Property = {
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

export type PropertyForm = {
  property_address: string;
  area_sqft: string;
  starting_bid: string;
  auction_start_date: string;
  auction_end_date: string;
};

export const toISOString = (value: string): string => {
  return new Date(value).toISOString();
};

export const toLocalDateTime = (value: string | null | undefined): string => {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  const offset = date.getTimezoneOffset() * 60000;
  return new Date(date.getTime() - offset).toISOString().slice(0, 16);
};

type ModalsProps = {
  showAddModal: boolean;
  setShowAddModal: (v: boolean) => void;
  newProperty: PropertyForm;
  setNewProperty: (v: PropertyForm) => void;
  selectedNotice: File | null;
  setSelectedNotice: (f: File | null) => void;
  noticeInputRef: React.RefObject<HTMLInputElement>;
  handleNoticeSelection: (
    e: React.ChangeEvent<HTMLInputElement>,
    isEdit?: boolean
  ) => void;
  handleAddProperty: () => void;
  loading: boolean;
  initialPropertyForm: PropertyForm;

  showEditModal: boolean;
  setShowEditModal: (v: boolean) => void;
  editingProperty: Property | null;
  setEditingProperty: (p: Property | null) => void;
  editSelectedNotice: File | null;
  setEditSelectedNotice: (f: File | null) => void;
  editNoticeInputRef: React.RefObject<HTMLInputElement>;
  handleEditProperty: () => void;

  biddersModalOpen: boolean;
  setBiddersModalOpen: (v: boolean) => void;
  biddersModalProperty: any;
  biddersList: any[];
  biddersLoading: boolean;
};

export const AdminDashboardModals: React.FC<ModalsProps> = ({
  showAddModal,
  setShowAddModal,
  newProperty,
  setNewProperty,
  selectedNotice,
  setSelectedNotice,
  noticeInputRef,
  handleNoticeSelection,
  handleAddProperty,
  loading,
  initialPropertyForm,
  showEditModal,
  setShowEditModal,
  editingProperty,
  setEditingProperty,
  editSelectedNotice,
  setEditSelectedNotice,
  editNoticeInputRef,
  handleEditProperty,
  biddersModalOpen,
  setBiddersModalOpen,
  biddersModalProperty,
  biddersList,
  biddersLoading,
}) => {
  return (
    <>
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
                      property_address: e.target.value,
                    })
                  }
                  maxLength={500}
                />
              </div>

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
                      area_sqft: e.target.value,
                    })
                  }
                />
              </div>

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
                      starting_bid: e.target.value,
                    })
                  }
                />
              </div>
            </div>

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
                        auction_start_date: e.target.value,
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
                        auction_end_date: e.target.value,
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
                      property_address: e.target.value,
                    })
                  }
                  maxLength={500}
                />
              </div>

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
                      area_sqft:
                        e.target.value === '' ? null : Number(e.target.value),
                    })
                  }
                />
              </div>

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
                      starting_bid: Number(e.target.value),
                    })
                  }
                />
              </div>
            </div>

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
                    value={toLocalDateTime(
                      editingProperty.auction_start_date
                    )}
                    onChange={(e) =>
                      setEditingProperty({
                        ...editingProperty,
                        auction_start_date: e.target.value
                          ? toISOString(e.target.value)
                          : null,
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
                          : null,
                      })
                    }
                  />
                </div>
              </div>

              <div className="auction-info-note">
                <span>ⓘ</span>
                Changes to the auction schedule will affect when users can place
                bids.
              </div>
            </div>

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

      {/* VIEW BIDDERS MODAL */}
      {biddersModalOpen && (
        <div
          className="bidders-modal-overlay"
          onClick={() => setBiddersModalOpen(false)}
        >
          <div
            className="bidders-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bidders-modal-header">
              <div>
                <h2>Bidders</h2>
                <p>
                  {biddersModalProperty?.property_address ||
                    biddersModalProperty?.property_name ||
                    biddersModalProperty?.title ||
                    `Property #${biddersModalProperty?.id}`}
                </p>
              </div>
              <button
                className="bidders-modal-close"
                onClick={() => setBiddersModalOpen(false)}
                aria-label="Close bidders modal"
              >
                ✕
              </button>
            </div>

            <div className="bidders-modal-body">
              {biddersLoading ? (
                <div className="bidders-loading">⏳ Loading bidders...</div>
              ) : biddersList.length === 0 ? (
                <div className="bidders-empty">
                  No bidders yet for this property.
                </div>
              ) : (
                <table className="bidders-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Bidder Name</th>
                      <th>Bid Amount</th>
                      <th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {biddersList.map((b: any, idx: number) => (
                      <tr key={b.id ?? idx}>
                        <td>{idx + 1}</td>
                        <td>{b.user_name || b.user_email || '—'}</td>
                        <td>₹{Number(b.bid_amount).toLocaleString()}</td>
                        <td>
                          {b.created_at
                            ? new Date(b.created_at).toLocaleString('en-IN')
                            : '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};