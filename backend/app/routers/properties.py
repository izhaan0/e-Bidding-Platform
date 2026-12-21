# from fastapi import APIRouter, Depends, HTTPException, status
# from sqlalchemy.orm import Session
# from typing import List
# from .. import models, schemas
# from ..database import get_db

# router = APIRouter(prefix="/api/properties", tags=["properties"])

# @router.post("/", response_model=schemas.PropertyResponse)
# async def create_property(
#     property_data: schemas.PropertyCreate,
#     db: Session = Depends(get_db)
# ):
#     """Create a new property (Admin only)"""
    
#     # Validate images (max 4)
    
#     # For now, use a default admin user (you'll add authentication later)
#     # This will be replaced with actual user ID from auth
#     admin_user = db.query(models.User).filter(models.User.is_admin == True).first()
#     if not admin_user:
#         raise HTTPException(
#             status_code=400,
#             detail="No admin user found"
#         )
    
#     # Create property
#     new_property = models.Property(
#         property_name=property_data.property_name,
#         location=property_data.location,
#         starting_bid=property_data.starting_bid,
#         current_bid=property_data.starting_bid,
#         images=[],  # Placeholder for images (you'll handle image uploads later)
#         created_by=admin_user.id,
#         is_active=True
#     )
    
#     db.add(new_property)
#     db.commit()
#     db.refresh(new_property)
    
#     return new_property

# @router.get("/", response_model=List[schemas.PropertyResponse])
# async def get_all_properties(
#     skip: int = 0,
#     limit: int = 100,
#     db: Session = Depends(get_db)
# ):
#     """Get all properties"""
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
# async def get_property(property_id: int, db: Session = Depends(get_db)):
#     """Get a single property by ID"""
#     property = db.query(models.Property).filter(
#         models.Property.id == property_id,
#         models.Property.is_active == True
#     ).first()
    
#     if not property:
#         raise HTTPException(status_code=404, detail="Property not found")
    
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
#     """Update a property (Admin only)"""
    
#     property = db.query(models.Property).filter(
#         models.Property.id == property_id
#     ).first()
    
#     if not property:
#         raise HTTPException(status_code=404, detail="Property not found")
    
#     # Update fields
#     update_data = property_data.dict(exclude_unset=True)

#     for key, value in update_data.items():
#         setattr(property, key, value)
    
#     db.commit()
#     db.refresh(property)
    
#     property.bidder_count = db.query(models.Bidder).filter(
#         models.Bidder.property_id == property.id
#     ).count()
    
#     return property

# @router.delete("/{property_id}")
# async def delete_property(property_id: int, db: Session = Depends(get_db)):
#     """Delete a property (soft delete)"""
    
#     property = db.query(models.Property).filter(
#         models.Property.id == property_id
#     ).first()
    
#     if not property:
#         raise HTTPException(status_code=404, detail="Property not found")
    
#     property.is_active = False
#     db.commit()
    
#     return {"message": "Property deleted successfully"}

# @router.post("/{property_id}/place-bid")
# async def place_bid(
#     property_id: int,
#     bid_data: schemas.BidderCreate,
#     db: Session = Depends(get_db)
# ):
#     """Place a bid on a property"""
    
#     property = db.query(models.Property).filter(
#         models.Property.id == property_id,
#         models.Property.is_active == True
#     ).first()
    
#     if not property:
#         raise HTTPException(status_code=404, detail="Property not found")
    
#     # Check if bid is higher than current bid
#     if bid_data.bid_amount <= property.current_bid:
#         raise HTTPException(
#             status_code=400,
#             detail=f"Bid must be higher than current bid: ₹{property.current_bid}"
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
# async def get_property_bidders(property_id: int, db: Session = Depends(get_db)):
#     """Get all bidders for a property"""
    
#     bidders = db.query(models.Bidder).filter(
#         models.Bidder.property_id == property_id
#     ).order_by(models.Bidder.bid_amount.desc()).all()
    
#     return bidders




from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime, timezone

from .. import models, schemas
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


@router.post("/", response_model=schemas.PropertyResponse)
async def create_property(
    property_data: schemas.PropertyCreate,
    db: Session = Depends(get_db)
):
    """Create a new property (Admin only)."""

    # Validate auction schedule
    validate_auction_schedule(
        property_data.auction_start_date,
        property_data.auction_end_date
    )

    # For now, use a default admin user (you'll add authentication later)
    # This will be replaced with actual user ID from auth.
    admin_user = db.query(models.User).filter(
        models.User.is_admin == True
    ).first()

    if not admin_user:
        raise HTTPException(
            status_code=400,
            detail="No admin user found"
        )

    # Create property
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

    # Add bidder count
    for prop in properties:
        prop.bidder_count = db.query(models.Bidder).filter(
            models.Bidder.property_id == prop.id
        ).count()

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

    property.bidder_count = db.query(models.Bidder).filter(
        models.Bidder.property_id == property.id
    ).count()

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

    # Get only fields provided by the admin
    update_data = property_data.dict(exclude_unset=True)

    # Work out the final auction dates after applying the update
    new_start_date = update_data.get(
        "auction_start_date",
        property.auction_start_date
    )

    new_end_date = update_data.get(
        "auction_end_date",
        property.auction_end_date
    )

    # If either auction date is being edited, both dates
    # must be present and form a valid schedule.
    if (
        "auction_start_date" in update_data
        or "auction_end_date" in update_data
    ):
        validate_auction_schedule(
            new_start_date,
            new_end_date
        )

    # Update the supplied fields
    for key, value in update_data.items():
        setattr(property, key, value)

    db.commit()
    db.refresh(property)

    property.bidder_count = db.query(models.Bidder).filter(
        models.Bidder.property_id == property.id
    ).count()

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


@router.post("/{property_id}/place-bid")
async def place_bid(
    property_id: int,
    bid_data: schemas.BidderCreate,
    db: Session = Depends(get_db)
):
    """Place a bid on a property."""

    # Check that the property exists and is active
    property = db.query(models.Property).filter(
        models.Property.id == property_id,
        models.Property.is_active == True
    ).first()

    if not property:
        raise HTTPException(
            status_code=404,
            detail="Property not found"
        )

    # Ensure the property ID in the request matches the URL
    if bid_data.property_id != property_id:
        raise HTTPException(
            status_code=400,
            detail="Property ID does not match the request URL."
        )

    # Auction dates must be configured before bidding is allowed
    if (
        property.auction_start_date is None
        or property.auction_end_date is None
    ):
        raise HTTPException(
            status_code=400,
            detail="Auction schedule has not been configured. Bidding is unavailable."
        )

    # Validate the stored auction schedule
    validate_auction_schedule(
        property.auction_start_date,
        property.auction_end_date
    )

    # Get current UTC time
    current_time = datetime.now(timezone.utc)

    # Reject bids before the auction starts
    if current_time < property.auction_start_date:
        raise HTTPException(
            status_code=400,
            detail=(
                "Bidding has not started yet. "
                f"The auction starts at {property.auction_start_date.isoformat()}."
            )
        )

    # Reject bids after the auction ends
    if current_time > property.auction_end_date:
        raise HTTPException(
            status_code=400,
            detail="This auction has ended. Bidding is no longer allowed."
        )

    # Check if bid is higher than current bid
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

    # For now, use a default user (you'll add authentication later)
    default_user = db.query(models.User).filter(
        models.User.is_verified == True
    ).first()

    if not default_user:
        raise HTTPException(
            status_code=400,
            detail="No user found to place bid"
        )

    # Create bidder record
    new_bid = models.Bidder(
        property_id=property_id,
        user_id=default_user.id,
        user_email=default_user.email,
        user_name=default_user.full_name,
        bid_amount=bid_data.bid_amount
    )

    # Update property's current bid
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
