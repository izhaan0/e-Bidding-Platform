# from fastapi import APIRouter, Depends, HTTPException, status
# from sqlalchemy.orm import Session
# from typing import List
# from datetime import datetime, timezone

# from .. import models, schemas
# from ..database import get_db


# router = APIRouter(prefix="/api/properties", tags=["properties"])


# def validate_auction_schedule(start_date, end_date):
#     """Validate that both auction dates exist and are in the correct order."""

#     if start_date is None or end_date is None:
#         raise HTTPException(
#             status_code=400,
#             detail="Both auction starting and ending dates are required."
#         )

#     if start_date.tzinfo is None or start_date.utcoffset() is None:
#         raise HTTPException(
#             status_code=400,
#             detail="Auction starting date must include timezone information."
#         )

#     if end_date.tzinfo is None or end_date.utcoffset() is None:
#         raise HTTPException(
#             status_code=400,
#             detail="Auction ending date must include timezone information."
#         )

#     if end_date <= start_date:
#         raise HTTPException(
#             status_code=400,
#             detail="Auction ending date must be later than starting date."
#         )


# @router.post("/", response_model=schemas.PropertyResponse)
# async def create_property(
#     property_data: schemas.PropertyCreate,
#     db: Session = Depends(get_db)
# ):
#     """Create a new property (Admin only)."""

#     # Validate auction schedule
#     validate_auction_schedule(
#         property_data.auction_start_date,
#         property_data.auction_end_date
#     )

#     # For now, use a default admin user (you'll add authentication later)
#     # This will be replaced with actual user ID from auth.
#     admin_user = db.query(models.User).filter(
#         models.User.is_admin == True
#     ).first()

#     if not admin_user:
#         raise HTTPException(
#             status_code=400,
#             detail="No admin user found"
#         )

#     # Create property
#     new_property = models.Property(
#         property_address=property_data.property_address,
#         area_sqft=property_data.area_sqft,
#         starting_bid=property_data.starting_bid,
#         current_bid=property_data.starting_bid,
#         auction_start_date=property_data.auction_start_date,
#         auction_end_date=property_data.auction_end_date,
#         created_by=admin_user.id,
#         is_active=True
#     )

#     db.add(new_property)
#     db.commit()
#     db.refresh(new_property)

#     new_property.bidder_count = 0

#     return new_property


# @router.get("/", response_model=List[schemas.PropertyResponse])
# async def get_all_properties(
#     skip: int = 0,
#     limit: int = 100,
#     db: Session = Depends(get_db)
# ):
#     """Get all active properties."""

#     properties = db.query(models.Property).filter(
#         models.Property.is_active == True
#     ).offset(skip).limit(limit).all()

#     # Add bidder count
#     for prop in properties:
#         prop.bidder_count = db.query(models.Bidder).filter(
#             models.Bidder.property_id == prop.id
#         ).count()

#     return properties


# @router.get("/{property_id}", response_model=schemas.PropertyResponse)
# async def get_property(
#     property_id: int,
#     db: Session = Depends(get_db)
# ):
#     """Get a single property by ID."""

#     property = db.query(models.Property).filter(
#         models.Property.id == property_id,
#         models.Property.is_active == True
#     ).first()

#     if not property:
#         raise HTTPException(
#             status_code=404,
#             detail="Property not found"
#         )

#     property.bidder_count = db.query(models.Bidder).filter(
#         models.Bidder.property_id == property.id
#     ).count()

#     return property


# @router.put("/{property_id}", response_model=schemas.PropertyResponse)
# async def update_property(
#     property_id: int,
#     property_data: schemas.PropertyUpdate,
#     db: Session = Depends(get_db)
# ):
#     """Update a property (Admin only)."""

#     property = db.query(models.Property).filter(
#         models.Property.id == property_id
#     ).first()

#     if not property:
#         raise HTTPException(
#             status_code=404,
#             detail="Property not found"
#         )

#     # Get only fields provided by the admin
#     update_data = property_data.dict(exclude_unset=True)

#     # Work out the final auction dates after applying the update
#     new_start_date = update_data.get(
#         "auction_start_date",
#         property.auction_start_date
#     )

#     new_end_date = update_data.get(
#         "auction_end_date",
#         property.auction_end_date
#     )

#     # If either auction date is being edited, both dates
#     # must be present and form a valid schedule.
#     if (
#         "auction_start_date" in update_data
#         or "auction_end_date" in update_data
#     ):
#         validate_auction_schedule(
#             new_start_date,
#             new_end_date
#         )

#     # Update the supplied fields
#     for key, value in update_data.items():
#         setattr(property, key, value)

#     db.commit()
#     db.refresh(property)

#     property.bidder_count = db.query(models.Bidder).filter(
#         models.Bidder.property_id == property.id
#     ).count()

#     return property


# @router.delete("/{property_id}")
# async def delete_property(
#     property_id: int,
#     db: Session = Depends(get_db)
# ):
#     """Delete a property (soft delete)."""

#     property = db.query(models.Property).filter(
#         models.Property.id == property_id
#     ).first()

#     if not property:
#         raise HTTPException(
#             status_code=404,
#             detail="Property not found"
#         )

#     property.is_active = False
#     db.commit()

#     return {"message": "Property deleted successfully"}


# @router.post("/{property_id}/place-bid")
# async def place_bid(
#     property_id: int,
#     bid_data: schemas.BidderCreate,
#     db: Session = Depends(get_db)
# ):
#     """Place a bid on a property."""

#     # Check that the property exists and is active
#     property = db.query(models.Property).filter(
#         models.Property.id == property_id,
#         models.Property.is_active == True
#     ).first()

#     if not property:
#         raise HTTPException(
#             status_code=404,
#             detail="Property not found"
#         )

#     # Ensure the property ID in the request matches the URL
#     if bid_data.property_id != property_id:
#         raise HTTPException(
#             status_code=400,
#             detail="Property ID does not match the request URL."
#         )

#     # Auction dates must be configured before bidding is allowed
#     if (
#         property.auction_start_date is None
#         or property.auction_end_date is None
#     ):
#         raise HTTPException(
#             status_code=400,
#             detail="Auction schedule has not been configured. Bidding is unavailable."
#         )

#     # Validate the stored auction schedule
#     validate_auction_schedule(
#         property.auction_start_date,
#         property.auction_end_date
#     )

#     # Get current UTC time
#     current_time = datetime.now(timezone.utc)

#     # Reject bids before the auction starts
#     if current_time < property.auction_start_date:
#         raise HTTPException(
#             status_code=400,
#             detail=(
#                 "Bidding has not started yet. "
#                 f"The auction starts at {property.auction_start_date.isoformat()}."
#             )
#         )

#     # Reject bids after the auction ends
#     if current_time > property.auction_end_date:
#         raise HTTPException(
#             status_code=400,
#             detail="This auction has ended. Bidding is no longer allowed."
#         )

#     # Check if bid is higher than current bid
#     current_bid = (
#         property.current_bid
#         if property.current_bid is not None
#         else property.starting_bid
#     )

#     if bid_data.bid_amount <= current_bid:
#         raise HTTPException(
#             status_code=400,
#             detail=f"Bid must be higher than current bid: ₹{current_bid}"
#         )

#     # For now, use a default user (you'll add authentication later)
#     default_user = db.query(models.User).filter(
#         models.User.is_verified == True
#     ).first()

#     if not default_user:
#         raise HTTPException(
#             status_code=400,
#             detail="No user found to place bid"
#         )

#     # Create bidder record
#     new_bid = models.Bidder(
#         property_id=property_id,
#         user_id=default_user.id,
#         user_email=default_user.email,
#         user_name=default_user.full_name,
#         bid_amount=bid_data.bid_amount
#     )

#     # Update property's current bid
#     property.current_bid = bid_data.bid_amount

#     db.add(new_bid)
#     db.commit()

#     return {
#         "message": "Bid placed successfully",
#         "new_current_bid": property.current_bid
#     }


# @router.get("/{property_id}/bidders", response_model=List[schemas.BidderResponse])
# async def get_property_bidders(
#     property_id: int,
#     db: Session = Depends(get_db)
# ):
#     """Get all bidders for a property."""

#     bidders = db.query(models.Bidder).filter(
#         models.Bidder.property_id == property_id
#     ).order_by(models.Bidder.bid_amount.desc()).all()

#     return bidders






from fastapi import APIRouter, Depends, Header, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import datetime, timezone

from .. import models, schemas, storage
from ..database import get_db


router = APIRouter(prefix="/api/properties", tags=["properties"])


def validate_auction_schedule(start_date, end_date):
    """Validate that both auction dates exist and are in the correct order."""

    if start_date is None or end_date is None:
        raise HTTPException(
            status_code=400,
            detail="Both auction starting and ending dates are required."
        )

    if start_date.tzinfo is None or start_date.utcoffset() is None:
        raise HTTPException(
            status_code=400,
            detail="Auction starting date must include timezone information."
        )

    if end_date.tzinfo is None or end_date.utcoffset() is None:
        raise HTTPException(
            status_code=400,
            detail="Auction ending date must include timezone information."
        )

    if end_date <= start_date:
        raise HTTPException(
            status_code=400,
            detail="Auction ending date must be later than starting date."
        )


def _populate_property_meta(db: Session, prop: models.Property) -> models.Property:
    prop.bidder_count = db.query(models.Bidder).filter(
        models.Bidder.property_id == prop.id
    ).count()
    prop.has_document = db.query(models.PropertyDocument).filter(
        models.PropertyDocument.property_id == prop.id
    ).first() is not None
    return prop


def get_request_user(
    x_user_email: Optional[str] = Header(default=None, alias="X-User-Email"),
    db: Session = Depends(get_db),
) -> models.User:
    """Resolve current user (replace with JWT/session auth when ready)."""
    if x_user_email:
        user = db.query(models.User).filter(
            models.User.email == x_user_email.strip().lower(),
            models.User.is_verified == True,
        ).first()
        if not user:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid or unverified user account.",
            )
        return user

    default_user = db.query(models.User).filter(
        models.User.is_verified == True
    ).first()
    if not default_user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required to access property documents.",
        )
    return default_user


def require_admin(user: models.User = Depends(get_request_user)) -> models.User:
    if not user.is_admin:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin privileges required.",
        )
    return user


@router.post("/", response_model=schemas.PropertyResponse)
async def create_property(
    property_data: schemas.PropertyCreate,
    db: Session = Depends(get_db)
):
    """Create a new property (Admin only)."""

    validate_auction_schedule(
        property_data.auction_start_date,
        property_data.auction_end_date
    )

    admin_user = db.query(models.User).filter(
        models.User.is_admin == True
    ).first()

    if not admin_user:
        raise HTTPException(
            status_code=400,
            detail="No admin user found"
        )

    new_property = models.Property(
        property_address=property_data.property_address,
        area_sqft=property_data.area_sqft,
        starting_bid=property_data.starting_bid,
        current_bid=property_data.starting_bid,
        auction_start_date=property_data.auction_start_date,
        auction_end_date=property_data.auction_end_date,
        created_by=admin_user.id,
        is_active=True
    )

    db.add(new_property)
    db.commit()
    db.refresh(new_property)

    new_property.bidder_count = 0
    new_property.has_document = False

    return new_property


@router.get("/", response_model=List[schemas.PropertyResponse])
async def get_all_properties(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    """Get all active properties."""

    properties = db.query(models.Property).filter(
        models.Property.is_active == True
    ).offset(skip).limit(limit).all()

    for prop in properties:
        _populate_property_meta(db, prop)

    return properties


@router.get("/{property_id}", response_model=schemas.PropertyResponse)
async def get_property(
    property_id: int,
    db: Session = Depends(get_db)
):
    """Get a single property by ID."""

    property = db.query(models.Property).filter(
        models.Property.id == property_id,
        models.Property.is_active == True
    ).first()

    if not property:
        raise HTTPException(
            status_code=404,
            detail="Property not found"
        )

    _populate_property_meta(db, property)

    return property


@router.put("/{property_id}", response_model=schemas.PropertyResponse)
async def update_property(
    property_id: int,
    property_data: schemas.PropertyUpdate,
    db: Session = Depends(get_db)
):
    """Update a property (Admin only)."""

    property = db.query(models.Property).filter(
        models.Property.id == property_id
    ).first()

    if not property:
        raise HTTPException(
            status_code=404,
            detail="Property not found"
        )

    update_data = property_data.dict(exclude_unset=True)

    new_start_date = update_data.get(
        "auction_start_date",
        property.auction_start_date
    )

    new_end_date = update_data.get(
        "auction_end_date",
        property.auction_end_date
    )

    if (
        "auction_start_date" in update_data
        or "auction_end_date" in update_data
    ):
        validate_auction_schedule(
            new_start_date,
            new_end_date
        )

    for key, value in update_data.items():
        setattr(property, key, value)

    db.commit()
    db.refresh(property)

    _populate_property_meta(db, property)

    return property


@router.delete("/{property_id}")
async def delete_property(
    property_id: int,
    db: Session = Depends(get_db)
):
    """Delete a property (soft delete)."""

    property = db.query(models.Property).filter(
        models.Property.id == property_id
    ).first()

    if not property:
        raise HTTPException(
            status_code=404,
            detail="Property not found"
        )

    property.is_active = False
    db.commit()

    return {"message": "Property deleted successfully"}


@router.post("/{property_id}/document/upload-url", response_model=schemas.DocumentUploadUrlResponse)
async def create_document_upload_url(
    property_id: int,
    payload: schemas.DocumentUploadUrlRequest,
    admin: models.User = Depends(require_admin),
    db: Session = Depends(get_db),
):
    """Admin: generate a short-lived presigned PUT URL for Neon Object Storage."""
    prop = db.query(models.Property).filter(
        models.Property.id == property_id,
        models.Property.is_active == True,
    ).first()
    if not prop:
        raise HTTPException(status_code=404, detail="Property not found")

    try:
        storage_key = storage.build_property_doc_key(property_id, payload.file_name)
        upload_url = storage.create_presigned_put_url(
            storage_key=storage_key,
            content_type=payload.content_type,
            expires_in=storage.PUT_URL_EXPIRY_SECONDS,
        )
    except RuntimeError as exc:
        raise HTTPException(status_code=500, detail=str(exc))

    return schemas.DocumentUploadUrlResponse(
        upload_url=upload_url,
        storage_key=storage_key,
        expires_in_seconds=storage.PUT_URL_EXPIRY_SECONDS,
    )


@router.post("/{property_id}/document/confirm", response_model=schemas.PropertyDocumentResponse)
async def confirm_document_upload(
    property_id: int,
    payload: schemas.DocumentConfirmRequest,
    admin: models.User = Depends(require_admin),
    db: Session = Depends(get_db),
):
    """Admin: verify the object exists in Neon Object Storage and save metadata in Postgres."""
    prop = db.query(models.Property).filter(
        models.Property.id == property_id,
        models.Property.is_active == True,
    ).first()
    if not prop:
        raise HTTPException(status_code=404, detail="Property not found")

    expected_prefix = f"properties/{property_id}/"
    if not payload.storage_key.startswith(expected_prefix):
        raise HTTPException(status_code=400, detail="Invalid storage_key for this property.")

    object_size = storage.head_object_exists(payload.storage_key)
    if object_size is None:
        raise HTTPException(
            status_code=400,
            detail="Uploaded file was not found in object storage. Please retry upload.",
        )

    doc = models.PropertyDocument(
        property_id=property_id,
        storage_key=payload.storage_key,
        file_name=payload.file_name.strip(),
        content_type=payload.content_type,
        file_size_bytes=object_size or payload.file_size_bytes,
        file_hash=payload.file_hash,
        access_level=payload.access_level,
        uploaded_by=admin.id,
    )
    db.add(doc)
    db.commit()
    db.refresh(doc)

    return doc


@router.get("/{property_id}/document/view-url", response_model=schemas.DocumentViewUrlResponse)
async def get_document_view_url(
    property_id: int,
    current_user: models.User = Depends(get_request_user),
    db: Session = Depends(get_db),
):
    """Authenticated user/admin: verify permission and return a 10-minute presigned GET URL."""
    prop = db.query(models.Property).filter(
        models.Property.id == property_id,
        models.Property.is_active == True,
    ).first()
    if not prop:
        raise HTTPException(status_code=404, detail="Property not found")

    doc = db.query(models.PropertyDocument).filter(
        models.PropertyDocument.property_id == property_id
    ).order_by(models.PropertyDocument.created_at.desc()).first()

    if not doc:
        raise HTTPException(status_code=404, detail="No document attached to this property.")

    if doc.access_level == "admin_only" and not current_user.is_admin:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="This document is restricted to administrators.",
        )

    try:
        download_url = storage.create_presigned_get_url(
            storage_key=doc.storage_key,
            file_name=doc.file_name,
            expires_in=storage.GET_URL_EXPIRY_SECONDS,
        )
    except RuntimeError as exc:
        raise HTTPException(status_code=500, detail=str(exc))

    return schemas.DocumentViewUrlResponse(
        download_url=download_url,
        file_name=doc.file_name,
        expires_in_seconds=storage.GET_URL_EXPIRY_SECONDS,
    )


@router.post("/{property_id}/place-bid")
async def place_bid(
    property_id: int,
    bid_data: schemas.BidderCreate,
    db: Session = Depends(get_db)
):
    """Place a bid on a property."""

    property = db.query(models.Property).filter(
        models.Property.id == property_id,
        models.Property.is_active == True
    ).first()

    if not property:
        raise HTTPException(
            status_code=404,
            detail="Property not found"
        )

    if bid_data.property_id != property_id:
        raise HTTPException(
            status_code=400,
            detail="Property ID does not match the request URL."
        )

    if (
        property.auction_start_date is None
        or property.auction_end_date is None
    ):
        raise HTTPException(
            status_code=400,
            detail="Auction schedule has not been configured. Bidding is unavailable."
        )

    validate_auction_schedule(
        property.auction_start_date,
        property.auction_end_date
    )

    current_time = datetime.now(timezone.utc)

    if current_time < property.auction_start_date:
        raise HTTPException(
            status_code=400,
            detail=(
                "Bidding has not started yet. "
                f"The auction starts at {property.auction_start_date.isoformat()}."
            )
        )

    if current_time > property.auction_end_date:
        raise HTTPException(
            status_code=400,
            detail="This auction has ended. Bidding is no longer allowed."
        )

    current_bid = (
        property.current_bid
        if property.current_bid is not None
        else property.starting_bid
    )

    if bid_data.bid_amount <= current_bid:
        raise HTTPException(
            status_code=400,
            detail=f"Bid must be higher than current bid: ₹{current_bid}"
        )

    default_user = db.query(models.User).filter(
        models.User.is_verified == True
    ).first()

    if not default_user:
        raise HTTPException(
            status_code=400,
            detail="No user found to place bid"
        )

    new_bid = models.Bidder(
        property_id=property_id,
        user_id=default_user.id,
        user_email=default_user.email,
        user_name=default_user.full_name,
        bid_amount=bid_data.bid_amount
    )

    property.current_bid = bid_data.bid_amount

    db.add(new_bid)
    db.commit()

    return {
        "message": "Bid placed successfully",
        "new_current_bid": property.current_bid
    }


@router.get("/{property_id}/bidders", response_model=List[schemas.BidderResponse])
async def get_property_bidders(
    property_id: int,
    db: Session = Depends(get_db)
):
    """Get all bidders for a property."""

    bidders = db.query(models.Bidder).filter(
        models.Bidder.property_id == property_id
    ).order_by(models.Bidder.bid_amount.desc()).all()

    return bidders
