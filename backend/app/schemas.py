
# from pydantic import BaseModel, EmailStr
# from typing import Optional
# from datetime import datetime

# class UserCreate(BaseModel):
#     full_name: str
#     email: EmailStr
#     password: str

# class OTPRequest(BaseModel):
#     full_name: str
#     email: EmailStr
#     password: str  # This MUST be here

# class OTPVerify(BaseModel):
#     email: EmailStr
#     otp: str

# class UserResponse(BaseModel):
#     id: int
#     full_name: str
#     email: str
#     is_verified: bool
#     created_at: datetime
    
#     class Config:
#         from_attributes = True

# class OTPResponse(BaseModel):
#     message: str
#     success: bool




from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import datetime

# Property Schemas
class PropertyCreate(BaseModel):
    property_name: str
    location: str
    starting_bid: float

class PropertyUpdate(BaseModel):
    property_name: Optional[str] = None
    location: Optional[str] = None
    # images: Optional[List[str]] = None
    starting_bid: Optional[float] = None
    is_active: Optional[bool] = None

class PropertyResponse(BaseModel):
    id: int
    property_name: str
    location: str
    # images: List[str]
    starting_bid: float
    current_bid: Optional[float] = None
    is_active: bool
    created_by: int
    created_at: datetime
    updated_at: Optional[datetime] = None
    bidder_count: int = 0
    
    class Config:
        from_attributes = True

# Bidder Schemas
class BidderCreate(BaseModel):
    property_id: int
    bid_amount: float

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