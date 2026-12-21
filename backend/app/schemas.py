
# from pydantic import BaseModel, EmailStr
# from typing import Optional, List
# from datetime import datetime

# # Property Schemas
# class PropertyCreate(BaseModel):
#     property_name: str
#     location: str
#     starting_bid: float

# class PropertyUpdate(BaseModel):
#     property_name: Optional[str] = None
#     location: Optional[str] = None
#     # images: Optional[List[str]] = None
#     starting_bid: Optional[float] = None
#     is_active: Optional[bool] = None

# class PropertyResponse(BaseModel):
#     id: int
#     property_name: str
#     location: str
#     # images: List[str]
#     starting_bid: float
#     current_bid: Optional[float] = None
#     is_active: bool
#     created_by: int
#     created_at: datetime
#     updated_at: Optional[datetime] = None
#     bidder_count: int = 0
    
#     class Config:
#         from_attributes = True

# # Bidder Schemas
# class BidderCreate(BaseModel):
#     property_id: int
#     bid_amount: float

# class BidderResponse(BaseModel):
#     id: int
#     property_id: int
#     user_id: int
#     user_email: str
#     user_name: str
#     bid_amount: float
#     bid_time: datetime
    
#     class Config:
#         from_attributes = True

# # User Schemas (existing)
# class UserCreate(BaseModel):
#     full_name: str
#     email: EmailStr
#     password: str

# class UserResponse(BaseModel):
#     id: int
#     full_name: str
#     email: str
#     is_verified: bool
#     is_admin: bool
#     created_at: datetime
    
#     class Config:
#         from_attributes = True





from pydantic import BaseModel, EmailStr, Field, validator, root_validator
from typing import Optional, List
from datetime import datetime


# Property Schemas

class PropertyCreate(BaseModel):
    property_address: str = Field(..., min_length=5)
    area_sqft: float = Field(..., gt=0)
    starting_bid: float = Field(..., gt=0)
    auction_start_date: datetime
    auction_end_date: datetime

    @validator("property_address")
    def validate_property_address(cls, value):
        value = value.strip()

        if not value:
            raise ValueError("Property address is required")

        return value

    @validator("auction_start_date", "auction_end_date")
    def validate_auction_timezone(cls, value):
        if value.tzinfo is None or value.utcoffset() is None:
            raise ValueError(
                "Auction dates must include timezone information"
            )

        return value

    @root_validator(skip_on_failure=True)
    def validate_auction_dates(cls, values):
        start_date = values.get("auction_start_date")
        end_date = values.get("auction_end_date")

        if start_date and end_date and end_date <= start_date:
            raise ValueError(
                "Auction ending date must be later than starting date"
            )

        return values


class PropertyUpdate(BaseModel):
    property_address: Optional[str] = None
    area_sqft: Optional[float] = Field(None, gt=0)

    # Old fields retained for compatibility
    

    starting_bid: Optional[float] = Field(None, gt=0)
    auction_start_date: Optional[datetime] = None
    auction_end_date: Optional[datetime] = None
    is_active: Optional[bool] = None

    @validator("property_address")
    def validate_property_address(cls, value):
        if value is not None:
            value = value.strip()

            if not value:
                raise ValueError("Property address cannot be empty")

        return value

    @validator("auction_start_date", "auction_end_date")
    def validate_auction_timezone(cls, value):
        if value is not None:
            if value.tzinfo is None or value.utcoffset() is None:
                raise ValueError(
                    "Auction dates must include timezone information"
                )

        return value

    @root_validator(skip_on_failure=True)
    def validate_auction_dates(cls, values):
        start_date = values.get("auction_start_date")
        end_date = values.get("auction_end_date")

        if start_date and end_date and end_date <= start_date:
            raise ValueError(
                "Auction ending date must be later than starting date"
            )

        return values


class PropertyResponse(BaseModel):
    id: int

    property_address: str
    area_sqft: Optional[float] = None

    # Old fields retained temporarily
    
    starting_bid: float
    current_bid: Optional[float] = None

    auction_start_date: Optional[datetime] = None
    auction_end_date: Optional[datetime] = None

    is_active: bool
    created_by: Optional[int] = None
    created_at: datetime
    updated_at: Optional[datetime] = None

    bidder_count: int = 0

    class Config:
        from_attributes = True


# Bidder Schemas

class BidderCreate(BaseModel):
    property_id: int
    bid_amount: float = Field(..., gt=0)


class BidderResponse(BaseModel):
    id: int
    property_id: int
    user_id: int
    user_email: str
    user_name: str
    bid_amount: float
    bid_time: datetime

    class Config:
        from_attributes = True


# User Schemas (existing)

class UserCreate(BaseModel):
    full_name: str
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    id: int
    full_name: str
    email: str
    is_verified: bool
    is_admin: bool
    created_at: datetime

    class Config:
        from_attributes = True
