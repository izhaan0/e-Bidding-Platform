# from sqlalchemy import Column, Integer, String, DateTime, Boolean, Float, JSON, ForeignKey, text
# from sqlalchemy.sql import func
# from sqlalchemy.orm import relationship
# from .database import Base

# class User(Base):
#     __tablename__ = "users"
    
#     id = Column(Integer, primary_key=True, index=True)
#     full_name = Column(String, nullable=False)
#     email = Column(String, unique=True, index=True, nullable=False)
#     password_hash = Column(String, nullable=True)
#     is_verified = Column(Boolean, default=False)
#     is_admin = Column(Boolean, default=False)
#     created_at = Column(DateTime(timezone=True), server_default=func.now())
    
#     # Relationship with properties
#     properties = relationship("Property", back_populates="admin")


# class Property(Base):
#     __tablename__ = "properties"

#     id = Column(Integer, primary_key=True, index=True)

#     # New property information
#     property_address = Column(String, nullable=False)
#     area_sqft = Column(Float, nullable=True)

#     starting_bid = Column(Float, nullable=False)
#     current_bid = Column(Float, nullable=True)

#     # Auction schedule
#     auction_start_date = Column(DateTime(timezone=True), nullable=True)
#     auction_end_date = Column(DateTime(timezone=True), nullable=True)

#     is_active = Column(Boolean, default=True)

#     created_by = Column(Integer, ForeignKey("users.id"))

#     created_at = Column(DateTime(timezone=True), server_default=func.now())
#     updated_at = Column(DateTime(timezone=True), onupdate=func.now())

#     # Relationships
#     admin = relationship("User", back_populates="properties")
#     bidders = relationship("Bidder", back_populates="property")


# class Bidder(Base):
#     __tablename__ = "bidders"
    
#     id = Column(Integer, primary_key=True, index=True)
#     property_id = Column(Integer, ForeignKey("properties.id"))
#     user_id = Column(Integer, ForeignKey("users.id"))
#     user_email = Column(String, nullable=False)
#     user_name = Column(String, nullable=False)
#     bid_amount = Column(Float, nullable=False)
#     bid_time = Column(DateTime(timezone=True), server_default=func.now())
    
#     # Relationships
#     property = relationship("Property", back_populates="bidders")
#     user = relationship("User")

# class OTPVerification(Base):
#     __tablename__ = "otp_verifications"

#     id = Column(Integer, primary_key=True, index=True)
#     email = Column(String, index=True, nullable=False)
#     otp = Column(String, nullable=False)
#     otp_type = Column(String, nullable=False, default="signup", server_default="signup")
#     is_used = Column(Boolean, default=False)
#     created_at = Column(DateTime(timezone=True), server_default=func.now())
#     expires_at = Column(DateTime(timezone=True))


# class PasswordResetToken(Base):
#     __tablename__ = "password_reset_tokens"

#     id = Column(Integer, primary_key=True, index=True)
#     user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
#     token_hash = Column(String, unique=True, nullable=False, index=True)
#     is_used = Column(Boolean, default=False, nullable=False)
#     created_at = Column(DateTime(timezone=True), server_default=func.now())
#     expires_at = Column(DateTime(timezone=True), nullable=False)

#     user = relationship("User")






from sqlalchemy import Column, Integer, String, DateTime, Boolean, Float, JSON, ForeignKey, text
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from .database import Base

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=True)
    is_verified = Column(Boolean, default=False)
    is_admin = Column(Boolean, default=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relationship with properties
    properties = relationship("Property", back_populates="admin")


class Property(Base):
    __tablename__ = "properties"

    id = Column(Integer, primary_key=True, index=True)

    # New property information
    property_address = Column(String, nullable=False)
    area_sqft = Column(Float, nullable=True)

    starting_bid = Column(Float, nullable=False)
    current_bid = Column(Float, nullable=True)

    # Auction schedule
    auction_start_date = Column(DateTime(timezone=True), nullable=True)
    auction_end_date = Column(DateTime(timezone=True), nullable=True)

    is_active = Column(Boolean, default=True)

    created_by = Column(Integer, ForeignKey("users.id"))

    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    admin = relationship("User", back_populates="properties")
    bidders = relationship("Bidder", back_populates="property")
    documents = relationship(
        "PropertyDocument",
        back_populates="property",
        cascade="all, delete-orphan",
    )


class PropertyDocument(Base):
    __tablename__ = "property_documents"

    id = Column(Integer, primary_key=True, index=True)
    property_id = Column(
        Integer,
        ForeignKey("properties.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
    )
    storage_key = Column(String, unique=True, nullable=False, index=True)
    file_name = Column(String, nullable=False)
    content_type = Column(String, nullable=False, default="application/pdf", server_default="application/pdf")
    file_size_bytes = Column(Integer, nullable=True)
    file_hash = Column(String(64), nullable=False)
    access_level = Column(String, nullable=False, default="authenticated", server_default="authenticated")
    uploaded_by = Column(Integer, ForeignKey("users.id"), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    # Relationships
    property = relationship("Property", back_populates="documents")
    uploader = relationship("User")


class Bidder(Base):
    __tablename__ = "bidders"
    
    id = Column(Integer, primary_key=True, index=True)
    property_id = Column(Integer, ForeignKey("properties.id"))
    user_id = Column(Integer, ForeignKey("users.id"))
    user_email = Column(String, nullable=False)
    user_name = Column(String, nullable=False)
    bid_amount = Column(Float, nullable=False)
    bid_time = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relationships
    property = relationship("Property", back_populates="bidders")
    user = relationship("User")

class OTPVerification(Base):
    __tablename__ = "otp_verifications"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, index=True, nullable=False)
    otp = Column(String, nullable=False)
    otp_type = Column(String, nullable=False, default="signup", server_default="signup")
    is_used = Column(Boolean, default=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    expires_at = Column(DateTime(timezone=True))


class PasswordResetToken(Base):
    __tablename__ = "password_reset_tokens"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    token_hash = Column(String, unique=True, nullable=False, index=True)
    is_used = Column(Boolean, default=False, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    expires_at = Column(DateTime(timezone=True), nullable=False)

    user = relationship("User")



