# from fastapi import APIRouter, Depends, HTTPException
# from sqlalchemy.orm import Session
# from .. import models
# from ..database import get_db
# from pydantic import BaseModel, EmailStr
# from passlib.context import CryptContext
# import random
# import smtplib
# import secrets
# import hashlib
# import html
# import os
# from email.mime.text import MIMEText
# from email.mime.multipart import MIMEMultipart
# from datetime import datetime, timedelta, timezone

# router = APIRouter(prefix="/api/auth", tags=["authentication"])

# # Password hashing
# pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# # Email configuration

# SMTP_SERVER = os.getenv("SMTP_SERVER", "smtp.gmail.com")
# SMTP_PORT = int(os.getenv("SMTP_PORT", 587))
# SMTP_EMAIL = os.getenv("SMTP_EMAIL")  # MUST be in .env
# SMTP_PASSWORD = os.getenv("SMTP_PASSWORD")  # MUST be in .env


# # Request Models
# class SignupRequest(BaseModel):
#     full_name: str
#     email: EmailStr
#     password: str

# class VerifyOTPRequest(BaseModel):
#     email: EmailStr
#     otp: str

# class LoginRequest(BaseModel):
#     email: EmailStr
#     password: str

# # Response Models
# class MessageResponse(BaseModel):
#     message: str
#     success: bool

# class LoginResponse(BaseModel):
#     success: bool
#     full_name: str
#     email: str
#     is_admin: bool = False  # This must be here


# class ForgotPasswordRequest(BaseModel):
#     email: EmailStr


# class VerifyResetOTPRequest(BaseModel):
#     email: EmailStr
#     otp: str


# class ResetPasswordRequest(BaseModel):
#     reset_token: str
#     new_password: str


# # Helper Functions
# def generate_otp():
#     """Generate a 6-digit OTP"""
#     return str(random.randint(100000, 999999))

# def send_otp_email(to_email: str, full_name: str, otp: str):
#     """Send OTP via email"""
#     try:
#         subject = "Verify Your Email - Delhi Waqf Property Portal"
#         html_content = f"""
#         <!DOCTYPE html>
#         <html>
#         <head>
#             <style>
#                 body {{ font-family: Arial, sans-serif; background-color: #f4f4f4; margin: 0; padding: 0; }}
#                 .container {{ max-width: 500px; margin: 50px auto; background: white; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 8px rgba(0,0,0,0.1); }}
#                 .header {{ background: linear-gradient(135deg, #112b32, #09488f); color: white; padding: 30px; text-align: center; }}
#                 .content {{ padding: 30px; text-align: center; }}
#                 .otp-code {{ font-size: 32px; font-weight: bold; color: #09488f; background: #f0f0f0; padding: 15px; border-radius: 8px; letter-spacing: 5px; margin: 20px 0; }}
#                 .footer {{ background: #f4f4f4; padding: 15px; text-align: center; font-size: 12px; color: #666; }}
#             </style>
#         </head>
#         <body>
#             <div class="container">
#                 <div class="header">
#                     <h2>Delhi Waqf Property Portal</h2>
#                 </div>
#                 <div class="content">
#                     <h3>Hello {full_name},</h3>
#                     <p>Thank you for signing up! Please use the following OTP to verify your email address:</p>
#                     <div class="otp-code">{otp}</div>
#                     <p>This OTP is valid for 10 minutes.</p>
#                     <p>If you didn't request this, please ignore this email.</p>
#                 </div>
#                 <div class="footer">
#                     <p>&copy; 2026 Delhi Waqf Property e-Bidding Portal. All rights reserved.</p>
#                 </div>
#             </div>
#         </body>
#         </html>
#         """
        
#         msg = MIMEMultipart("alternative")
#         msg["Subject"] = subject
#         msg["From"] = SMTP_EMAIL
#         msg["To"] = to_email
        
#         html_part = MIMEText(html_content, "html")
#         msg.attach(html_part)
        
#         with smtplib.SMTP(SMTP_SERVER, SMTP_PORT) as server:
#             server.starttls()
#             server.login(SMTP_EMAIL, SMTP_PASSWORD)
#             server.sendmail(SMTP_EMAIL, to_email, msg.as_string())
        
#         return True
#     except Exception as e:
#         print(f"Error sending email: {e}")
#         return False


# def send_password_reset_email(to_email: str, full_name: str, otp: str):
#     """Send password reset OTP to the registered email."""

#     try:
#         subject = "Password Reset OTP - Delhi Waqf Property Portal"

#         safe_name = html.escape(full_name)

#         html_content = f"""
#         <!DOCTYPE html>
#         <html>
#         <body style="font-family: Arial, sans-serif; background:#f4f4f4; padding:20px;">
#             <div style="max-width:500px; margin:auto; background:white;
#                         border-radius:10px; overflow:hidden;">
#                 <div style="background:#112b32; color:white; padding:25px;
#                             text-align:center;">
#                     <h2>Delhi Waqf Property Portal</h2>
#                     <p>Password Recovery</p>
#                 </div>

#                 <div style="padding:30px; text-align:center;">
#                     <h3>Hello {safe_name},</h3>

#                     <p>We received a request to reset your account password.</p>

#                     <p>Your password reset OTP is:</p>

#                     <div style="font-size:32px; font-weight:bold;
#                                 letter-spacing:6px; color:#09488f;
#                                 background:#f0f0f0; padding:15px;
#                                 border-radius:8px;">
#                         {otp}
#                     </div>

#                     <p>This OTP is valid for 10 minutes.</p>

#                     <p>If you did not request a password reset,
#                        please ignore this email.</p>
#                 </div>

#                 <div style="background:#f4f4f4; padding:15px;
#                             text-align:center; font-size:12px; color:#666;">
#                     Delhi Waqf Property e-Bidding Portal
#                 </div>
#             </div>
#         </body>
#         </html>
#         """

#         msg = MIMEMultipart("alternative")
#         msg["Subject"] = subject
#         msg["From"] = SMTP_EMAIL
#         msg["To"] = to_email

#         msg.attach(MIMEText(html_content, "html"))

#         with smtplib.SMTP(SMTP_SERVER, SMTP_PORT) as server:
#             server.starttls()
#             server.login(SMTP_EMAIL, SMTP_PASSWORD)
#             server.sendmail(SMTP_EMAIL, to_email, msg.as_string())

#         return True

#     except Exception as e:
#         print(f"Password reset email error: {e}")
#         return False


# def delete_existing_otps(
#     db: Session,
#     email: str,
#     otp_type: str = "signup"
# ):
#     db.query(models.OTPVerification).filter(
#         models.OTPVerification.email == email,
#         models.OTPVerification.otp_type == otp_type
#     ).delete(synchronize_session=False)

#     db.commit()

# def save_otp_to_db(
#     db: Session,
#     email: str,
#     otp: str,
#     otp_type: str = "signup"
# ):
#     """Save OTP for signup or password reset."""

#     db.query(models.OTPVerification).filter(
#         models.OTPVerification.email == email,
#         models.OTPVerification.otp_type == otp_type,
#         models.OTPVerification.is_used == False
#     ).delete(synchronize_session=False)

#     otp_record = models.OTPVerification(
#         email=email,
#         otp=otp,
#         otp_type=otp_type,
#         expires_at=datetime.now() + timedelta(minutes=10)
#     )

#     db.add(otp_record)
#     db.commit()
#     db.refresh(otp_record)

#     return otp_record


# # ==================== ENDPOINTS ====================

# @router.get("/ping")
# async def ping():
#     """Test endpoint to check if auth routes are working"""
#     return {"pong": True}

# @router.post("/signup", response_model=MessageResponse)
# async def signup(request: SignupRequest, db: Session = Depends(get_db)):
#     """Send OTP to user's email and create user account"""
    
#     print("\n" + "="*50)
#     print(f"📧 SIGNUP REQUEST")
#     print(f"   Email: {request.email}")
#     print(f"   Name: {request.full_name}")
#     print(f"   Password received: {'YES' if request.password else 'NO'}")
#     print("="*50)
    
#     # Check if user already exists and is verified
#     existing_user = db.query(models.User).filter(
#         models.User.email == request.email
#     ).first()
    
#     if existing_user and existing_user.is_verified:
#         raise HTTPException(status_code=400, detail="Email already registered")
    
#     # Generate OTP
#     otp = generate_otp()
#     print(f"   Generated OTP: {otp}")
    
#     # Send OTP via email
#     email_sent = send_otp_email(request.email, request.full_name, otp)
    
#     if not email_sent:
#         raise HTTPException(status_code=500, detail="Failed to send OTP. Please try again.")
    
#     # Delete any existing OTPs for this email
#     delete_existing_otps(db, request.email)
    
#     # Save OTP to database
#     save_otp_to_db(db, request.email, otp)
    
#     # Hash the password
#     hashed_password = pwd_context.hash(request.password)
#     print(f"   Hashed password: {hashed_password[:30]}...")
    
#     # Save or update user
#     if existing_user:
#         # Update existing unverified user
#         existing_user.full_name = request.full_name
#         existing_user.password_hash = hashed_password
#         existing_user.is_verified = False
#         print(f"   Updated existing user")
#     else:
#         # Create new user
#         new_user = models.User(
#             full_name=request.full_name,
#             email=request.email,
#             password_hash=hashed_password,
#             is_verified=False
#         )
#         db.add(new_user)
#         print(f"   Created new user")
    
#     db.commit()
    
#     # Verify the password was saved
#     saved_user = db.query(models.User).filter(models.User.email == request.email).first()
#     if saved_user and saved_user.password_hash:
#         print(f"   ✅ SUCCESS! Password hash saved to database!")
#     else:
#         print(f"   ❌ ERROR! Password hash NOT saved!")
    
#     return MessageResponse(
#         message="OTP sent successfully to your email",
#         success=True
#     )

# @router.post("/verify-otp", response_model=MessageResponse)
# async def verify_otp(request: VerifyOTPRequest, db: Session = Depends(get_db)):
#     """Verify OTP and mark user as verified"""
    
#     print("\n" + "="*50)
#     print(f"🔐 VERIFY OTP REQUEST")
#     print(f"   Email: {request.email}")
#     print(f"   OTP: {request.otp}")
#     print("="*50)
    
#     # Verify OTP
#     otp_record = db.query(models.OTPVerification).filter(
#         models.OTPVerification.otp_type == "signup",
#         models.OTPVerification.email == request.email,
#         models.OTPVerification.otp == request.otp,
#         models.OTPVerification.is_used == False,
#         models.OTPVerification.expires_at > datetime.now()
#     ).first()
    
#     if not otp_record:
#         raise HTTPException(status_code=400, detail="Invalid or expired OTP")
    
#     # Mark OTP as used
#     otp_record.is_used = True
    
#     # Find and update user to verified
#     user = db.query(models.User).filter(models.User.email == request.email).first()
    
#     if not user:
#         raise HTTPException(status_code=404, detail="User not found")
    
#     user.is_verified = True
#     db.commit()
    
#     print(f"   ✅ User {request.email} verified successfully!")
    
#     return MessageResponse(
#         message="Email verified successfully!",
#         success=True
#     )


# @router.post("/login", response_model=LoginResponse)
# async def login(request: LoginRequest, db: Session = Depends(get_db)):
#     """Login with email and password"""
    
#     email = request.email
#     password = request.password
    
#     print("\n" + "="*50)
#     print(f"🔑 LOGIN REQUEST")
#     print(f"   Email: {email}")
#     print(f"   Password received: {'YES' if password else 'NO'}")
#     print("="*50)
    
#     if not email or not password:
#         raise HTTPException(status_code=400, detail="Email and password required")
    
#     # Find user by email
#     user = db.query(models.User).filter(models.User.email == email).first()
    
#     if not user:
#         print(f"   ❌ User not found: {email}")
#         raise HTTPException(status_code=401, detail="Invalid email or password")
    
#     print(f"   User found: {user.full_name}")
#     print(f"   Has password hash: {user.password_hash is not None}")
#     print(f"   Is Admin: {user.is_admin}")
    
#     if not user.password_hash:
#         print(f"   ❌ No password hash in database!")
#         raise HTTPException(status_code=401, detail="Invalid email or password")
    
#     if not user.is_verified:
#         print(f"   ❌ User not verified")
#         raise HTTPException(status_code=401, detail="Please verify your email first")
    
#     # Verify password
#     password_valid = pwd_context.verify(password, user.password_hash)
#     print(f"   Password valid: {password_valid}")
    
#     if not password_valid:
#         raise HTTPException(status_code=401, detail="Invalid email or password")
    
#     print(f"   ✅ Login successful for {email}!")
    
#     return LoginResponse(
#         success=True,
#         full_name=user.full_name,
#         email=user.email,
#         is_admin=user.is_admin  # This must be included
#     )

# # ================= PASSWORD RESET ENDPOINTS =================

# @router.post("/forgot-password", response_model=MessageResponse)
# async def forgot_password(
#     request: ForgotPasswordRequest,
#     db: Session = Depends(get_db)
# ):
#     """Send password reset OTP to a registered, verified user."""

#     generic_message = (
#         "If an account exists for this email, "
#         "a password reset OTP has been sent."
#     )

#     user = db.query(models.User).filter(
#         models.User.email == request.email
#     ).first()

#     # Do not reveal whether an email is registered.
#     if not user or not user.is_verified:
#         return MessageResponse(
#             message=generic_message,
#             success=True
#         )

#     otp = generate_otp()

#     email_sent = send_password_reset_email(
#         request.email,
#         user.full_name,
#         otp
#     )

#     if not email_sent:
#         raise HTTPException(
#             status_code=500,
#             detail="Unable to send reset email. Please try again later."
#         )

#     save_otp_to_db(
#         db,
#         request.email,
#         otp,
#         otp_type="password_reset"
#     )

#     return MessageResponse(
#         message=generic_message,
#         success=True
#     )


# @router.post("/verify-reset-otp")
# async def verify_reset_otp(
#     request: VerifyResetOTPRequest,
#     db: Session = Depends(get_db)
# ):
#     """Verify password reset OTP and issue a temporary reset token."""

#     otp_record = db.query(models.OTPVerification).filter(
#         models.OTPVerification.email == request.email,
#         models.OTPVerification.otp == request.otp,
#         models.OTPVerification.otp_type == "password_reset",
#         models.OTPVerification.is_used == False,
#         models.OTPVerification.expires_at > datetime.now(timezone.utc)
#     ).with_for_update().first()

#     if not otp_record:
#         raise HTTPException(
#             status_code=400,
#             detail="Invalid or expired OTP. Please try again."
#         )

#     user = db.query(models.User).filter(
#         models.User.email == request.email,
#         models.User.is_verified == True
#     ).first()

#     if not user:
#         raise HTTPException(
#             status_code=400,
#             detail="Unable to verify this account."
#         )

#     # Mark OTP as used.
#     otp_record.is_used = True

#     # Generate a cryptographically secure reset token.
#     reset_token = secrets.token_urlsafe(32)

#     # Store only the SHA-256 hash of the token.
#     token_hash = hashlib.sha256(
#         reset_token.encode("utf-8")
#     ).hexdigest()

#     # Invalidate any previous unused reset tokens for this user.
#     db.query(models.PasswordResetToken).filter(
#         models.PasswordResetToken.user_id == user.id,
#         models.PasswordResetToken.is_used == False
#     ).update(
#         {"is_used": True},
#         synchronize_session=False
#     )

#     reset_record = models.PasswordResetToken(
#         user_id=user.id,
#         token_hash=token_hash,
#         expires_at=datetime.now() + timedelta(minutes=10)
#     )

#     db.add(reset_record)
#     db.commit()

#     return {
#         "success": True,
#         "message": "OTP verified successfully.",
#         "reset_token": reset_token
#     }


# @router.post("/reset-password", response_model=MessageResponse)
# async def reset_password(
#     request: ResetPasswordRequest,
#     db: Session = Depends(get_db)
# ):
#     """Set a new password after successful OTP verification."""

#     if len(request.new_password) < 8:
#         raise HTTPException(
#             status_code=400,
#             detail="Password must contain at least 8 characters."
#         )

#     token_hash = hashlib.sha256(
#         request.reset_token.encode("utf-8")
#     ).hexdigest()

#     reset_record = db.query(models.PasswordResetToken).filter(
#         models.PasswordResetToken.token_hash == token_hash,
#         models.PasswordResetToken.is_used == False,
#         models.PasswordResetToken.expires_at > datetime.now()
#     ).with_for_update().first()

#     if not reset_record:
#         raise HTTPException(
#             status_code=400,
#             detail="Invalid or expired password reset session. Please start again."
#         )

#     user = db.query(models.User).filter(
#         models.User.id == reset_record.user_id
#     ).with_for_update().first()

#     if not user:
#         raise HTTPException(
#             status_code=404,
#             detail="User account not found."
#         )

#     # Hash the new password using your existing bcrypt context.
#     user.password_hash = pwd_context.hash(request.new_password)

#     # Make the reset token unusable.
#     reset_record.is_used = True

#     db.commit()

#     return MessageResponse(
#         message="Password reset successfully. Please log in with your new password.",
#         success=True
#     )

# @router.get("/check-user/{email}")
# async def check_user(email: str, db: Session = Depends(get_db)):
#     """Check if user exists in database (debug endpoint)"""
#     from urllib.parse import unquote
    
#     decoded_email = unquote(email)
#     user = db.query(models.User).filter(models.User.email == decoded_email).first()
    
#     if user:
#         return {
#             "user_exists": True,
#             "user_verified": user.is_verified,
#             "user_data": {
#                 "id": user.id,
#                 "full_name": user.full_name,
#                 "email": user.email,
#                 "is_verified": user.is_verified,
#                 "created_at": str(user.created_at)
#             }
#         }
#     else:
#         return {
#             "user_exists": False,
#             "user_verified": False,
#             "user_data": None
#         }







from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from .. import models
from ..database import get_db
from pydantic import BaseModel, EmailStr
from passlib.context import CryptContext
import random
import smtplib
import secrets
import hashlib
import html
import os
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from datetime import datetime, timedelta, timezone

router = APIRouter(prefix="/api/auth", tags=["authentication"])

# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# Email configuration

SMTP_SERVER = os.getenv("SMTP_SERVER", "smtp.gmail.com")
SMTP_PORT = int(os.getenv("SMTP_PORT", 587))
SMTP_EMAIL = os.getenv("SMTP_EMAIL")  # MUST be in .env
SMTP_PASSWORD = os.getenv("SMTP_PASSWORD")  # MUST be in .env


# Request Models
class SignupRequest(BaseModel):
    full_name: str
    email: EmailStr
    password: str

class VerifyOTPRequest(BaseModel):
    email: EmailStr
    otp: str

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

# Response Models
class MessageResponse(BaseModel):
    message: str
    success: bool

class LoginResponse(BaseModel):
    success: bool
    full_name: str
    email: str
    is_admin: bool = False  # This must be here


class ForgotPasswordRequest(BaseModel):
    email: EmailStr


class VerifyResetOTPRequest(BaseModel):
    email: EmailStr
    otp: str


class ResetPasswordRequest(BaseModel):
    reset_token: str
    new_password: str


# Helper Functions
def generate_otp():
    """Generate a 6-digit OTP"""
    return str(random.randint(100000, 999999))

def send_otp_email(to_email: str, full_name: str, otp: str):
    """Send OTP via email"""
    try:
        subject = "Verify Your Email - Delhi Waqf Property Portal"
        html_content = f"""
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                body {{ font-family: Arial, sans-serif; background-color: #f4f4f4; margin: 0; padding: 0; }}
                .container {{ max-width: 500px; margin: 50px auto; background: white; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 8px rgba(0,0,0,0.1); }}
                .header {{ background: linear-gradient(135deg, #112b32, #09488f); color: white; padding: 30px; text-align: center; }}
                .content {{ padding: 30px; text-align: center; }}
                .otp-code {{ font-size: 32px; font-weight: bold; color: #09488f; background: #f0f0f0; padding: 15px; border-radius: 8px; letter-spacing: 5px; margin: 20px 0; }}
                .footer {{ background: #f4f4f4; padding: 15px; text-align: center; font-size: 12px; color: #666; }}
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h2>Delhi Waqf Property Portal</h2>
                </div>
                <div class="content">
                    <h3>Hello {full_name},</h3>
                    <p>Thank you for signing up! Please use the following OTP to verify your email address:</p>
                    <div class="otp-code">{otp}</div>
                    <p>This OTP is valid for 10 minutes.</p>
                    <p>If you didn't request this, please ignore this email.</p>
                </div>
                <div class="footer">
                    <p>&copy; 2026 Delhi Waqf Property e-Bidding Portal. All rights reserved.</p>
                </div>
            </div>
        </body>
        </html>
        """
        
        msg = MIMEMultipart("alternative")
        msg["Subject"] = subject
        msg["From"] = SMTP_EMAIL
        msg["To"] = to_email
        
        html_part = MIMEText(html_content, "html")
        msg.attach(html_part)
        
        with smtplib.SMTP(SMTP_SERVER, SMTP_PORT) as server:
            server.starttls()
            server.login(SMTP_EMAIL, SMTP_PASSWORD)
            server.sendmail(SMTP_EMAIL, to_email, msg.as_string())
        
        return True
    except Exception as e:
        print(f"Error sending email: {e}")
        return False


def send_password_reset_email(to_email: str, full_name: str, otp: str):
    """Send password reset OTP to the registered email."""

    try:
        subject = "Password Reset OTP - Delhi Waqf Property Portal"

        safe_name = html.escape(full_name)

        html_content = f"""
        <!DOCTYPE html>
        <html>
        <body style="font-family: Arial, sans-serif; background:#f4f4f4; padding:20px;">
            <div style="max-width:500px; margin:auto; background:white;
                        border-radius:10px; overflow:hidden;">
                <div style="background:#112b32; color:white; padding:25px;
                            text-align:center;">
                    <h2>Delhi Waqf Property Portal</h2>
                    <p>Password Recovery</p>
                </div>

                <div style="padding:30px; text-align:center;">
                    <h3>Hello {safe_name},</h3>

                    <p>We received a request to reset your account password.</p>

                    <p>Your password reset OTP is:</p>

                    <div style="font-size:32px; font-weight:bold;
                                letter-spacing:6px; color:#09488f;
                                background:#f0f0f0; padding:15px;
                                border-radius:8px;">
                        {otp}
                    </div>

                    <p>This OTP is valid for 10 minutes.</p>

                    <p>If you did not request a password reset,
                       please ignore this email.</p>
                </div>

                <div style="background:#f4f4f4; padding:15px;
                            text-align:center; font-size:12px; color:#666;">
                    Delhi Waqf Property e-Bidding Portal
                </div>
            </div>
        </body>
        </html>
        """

        msg = MIMEMultipart("alternative")
        msg["Subject"] = subject
        msg["From"] = SMTP_EMAIL
        msg["To"] = to_email

        msg.attach(MIMEText(html_content, "html"))

        with smtplib.SMTP(SMTP_SERVER, SMTP_PORT) as server:
            server.starttls()
            server.login(SMTP_EMAIL, SMTP_PASSWORD)
            server.sendmail(SMTP_EMAIL, to_email, msg.as_string())

        return True

    except Exception as e:
        print(f"Password reset email error: {e}")
        return False


def delete_existing_otps(
    db: Session,
    email: str,
    otp_type: str = "signup"
):
    db.query(models.OTPVerification).filter(
        models.OTPVerification.email == email,
        models.OTPVerification.otp_type == otp_type
    ).delete(synchronize_session=False)

    db.commit()

def save_otp_to_db(
    db: Session,
    email: str,
    otp: str,
    otp_type: str = "signup"
):
    """Save OTP for signup or password reset."""

    db.query(models.OTPVerification).filter(
        models.OTPVerification.email == email,
        models.OTPVerification.otp_type == otp_type,
        models.OTPVerification.is_used == False
    ).delete(synchronize_session=False)

    otp_record = models.OTPVerification(
        email=email,
        otp=otp,
        otp_type=otp_type,
        expires_at=datetime.now() + timedelta(minutes=10)
    )

    db.add(otp_record)
    db.commit()
    db.refresh(otp_record)

    return otp_record


# ==================== ENDPOINTS ====================

@router.get("/ping")
async def ping():
    """Test endpoint to check if auth routes are working"""
    return {"pong": True}

@router.post("/signup", response_model=MessageResponse)
async def signup(request: SignupRequest, db: Session = Depends(get_db)):
    """Send OTP to user's email and create user account"""
    
    print("\n" + "="*50)
    print(f"📧 SIGNUP REQUEST")
    print(f"   Email: {request.email}")
    print(f"   Name: {request.full_name}")
    print(f"   Password received: {'YES' if request.password else 'NO'}")
    print("="*50)
    
    # Check if user already exists and is verified
    existing_user = db.query(models.User).filter(
        models.User.email == request.email
    ).first()
    
    if existing_user and existing_user.is_verified:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    # Generate OTP
    otp = generate_otp()
    print(f"   Generated OTP: {otp}")
    
    # Send OTP via email
    email_sent = send_otp_email(request.email, request.full_name, otp)
    
    if not email_sent:
        raise HTTPException(status_code=500, detail="Failed to send OTP. Please try again.")
    
    # Delete any existing OTPs for this email
    delete_existing_otps(db, request.email)
    
    # Save OTP to database
    save_otp_to_db(db, request.email, otp)
    
    # Hash the password
    hashed_password = pwd_context.hash(request.password)
    print(f"   Hashed password: {hashed_password[:30]}...")
    
    # Save or update user
    if existing_user:
        # Update existing unverified user
        existing_user.full_name = request.full_name
        existing_user.password_hash = hashed_password
        existing_user.is_verified = False
        print(f"   Updated existing user")
    else:
        # Create new user
        new_user = models.User(
            full_name=request.full_name,
            email=request.email,
            password_hash=hashed_password,
            is_verified=False
        )
        db.add(new_user)
        print(f"   Created new user")
    
    db.commit()
    
    # Verify the password was saved
    saved_user = db.query(models.User).filter(models.User.email == request.email).first()
    if saved_user and saved_user.password_hash:
        print(f"   ✅ SUCCESS! Password hash saved to database!")
    else:
        print(f"   ❌ ERROR! Password hash NOT saved!")
    
    return MessageResponse(
        message="OTP sent successfully to your email",
        success=True
    )

@router.post("/verify-otp", response_model=MessageResponse)
async def verify_otp(request: VerifyOTPRequest, db: Session = Depends(get_db)):
    """Verify OTP and mark user as verified"""
    
    print("\n" + "="*50)
    print(f"🔐 VERIFY OTP REQUEST")
    print(f"   Email: {request.email}")
    print(f"   OTP: {request.otp}")
    print("="*50)
    
    # Verify OTP
    otp_record = db.query(models.OTPVerification).filter(
        models.OTPVerification.otp_type == "signup",
        models.OTPVerification.email == request.email,
        models.OTPVerification.otp == request.otp,
        models.OTPVerification.is_used == False,
        models.OTPVerification.expires_at > datetime.now()
    ).first()
    
    if not otp_record:
        raise HTTPException(status_code=400, detail="Invalid or expired OTP")
    
    # Mark OTP as used
    otp_record.is_used = True
    
    # Find and update user to verified
    user = db.query(models.User).filter(models.User.email == request.email).first()
    
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    user.is_verified = True
    db.commit()
    
    print(f"   ✅ User {request.email} verified successfully!")
    
    return MessageResponse(
        message="Email verified successfully!",
        success=True
    )


@router.post("/login", response_model=LoginResponse)
async def login(request: LoginRequest, db: Session = Depends(get_db)):
    """Login with email and password"""
    
    email = request.email
    password = request.password
    
    print("\n" + "="*50)
    print(f"🔑 LOGIN REQUEST")
    print(f"   Email: {email}")
    print(f"   Password received: {'YES' if password else 'NO'}")
    print("="*50)
    
    if not email or not password:
        raise HTTPException(status_code=400, detail="Email and password required")
    
    # Find user by email
    user = db.query(models.User).filter(models.User.email == email).first()
    
    if not user:
        print(f"   ❌ User not found: {email}")
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    print(f"   User found: {user.full_name}")
    print(f"   Has password hash: {user.password_hash is not None}")
    print(f"   Is Admin: {user.is_admin}")
    
    if not user.password_hash:
        print(f"   ❌ No password hash in database!")
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    if not user.is_verified:
        print(f"   ❌ User not verified")
        raise HTTPException(status_code=401, detail="Please verify your email first")
    
    # Verify password
    password_valid = pwd_context.verify(password, user.password_hash)
    print(f"   Password valid: {password_valid}")
    
    if not password_valid:
        raise HTTPException(status_code=401, detail="Invalid email or password")
    
    print(f"   ✅ Login successful for {email}!")
    
    return LoginResponse(
        success=True,
        full_name=user.full_name,
        email=user.email,
        is_admin=user.is_admin  # This must be included
    )

# ================= PASSWORD RESET ENDPOINTS =================


@router.post("/forgot-password", response_model=MessageResponse)
async def forgot_password(
    request: ForgotPasswordRequest,
    db: Session = Depends(get_db)
):
    """Send password reset OTP only to registered, verified users."""

    # Check whether the email exists in the database
    user = db.query(models.User).filter(
        models.User.email == request.email
    ).first()

    # If email is not registered
    if not user:
        raise HTTPException(
            status_code=404,
            detail="Please Sign Up first. This email address is not registered."
        )

    # If account exists but email is not verified
    if not user.is_verified:
        raise HTTPException(
            status_code=400,
            detail="Please complete your email verification before resetting your password."
        )

    # Generate OTP only after confirming registered and verified user
    otp = generate_otp()

    # Send OTP
    email_sent = send_password_reset_email(
        request.email,
        user.full_name,
        otp
    )

    if not email_sent:
        raise HTTPException(
            status_code=500,
            detail="Unable to send reset email. Please try again later."
        )

    # Save OTP in database
    save_otp_to_db(
        db,
        request.email,
        otp,
        otp_type="password_reset"
    )

    return MessageResponse(
        message="Password reset OTP sent successfully.",
        success=True
    )


@router.post("/verify-reset-otp")
async def verify_reset_otp(
    request: VerifyResetOTPRequest,
    db: Session = Depends(get_db)
):
    """Verify password reset OTP and issue a temporary reset token."""

    otp_record = db.query(models.OTPVerification).filter(
        models.OTPVerification.email == request.email,
        models.OTPVerification.otp == request.otp,
        models.OTPVerification.otp_type == "password_reset",
        models.OTPVerification.is_used == False,
        models.OTPVerification.expires_at > datetime.now(timezone.utc)
    ).with_for_update().first()

    if not otp_record:
        raise HTTPException(
            status_code=400,
            detail="Invalid or expired OTP. Please try again."
        )

    user = db.query(models.User).filter(
        models.User.email == request.email,
        models.User.is_verified == True
    ).first()

    if not user:
        raise HTTPException(
            status_code=400,
            detail="Unable to verify this account."
        )

    # Mark OTP as used.
    otp_record.is_used = True

    # Generate a cryptographically secure reset token.
    reset_token = secrets.token_urlsafe(32)

    # Store only the SHA-256 hash of the token.
    token_hash = hashlib.sha256(
        reset_token.encode("utf-8")
    ).hexdigest()

    # Invalidate any previous unused reset tokens for this user.
    db.query(models.PasswordResetToken).filter(
        models.PasswordResetToken.user_id == user.id,
        models.PasswordResetToken.is_used == False
    ).update(
        {"is_used": True},
        synchronize_session=False
    )

    reset_record = models.PasswordResetToken(
        user_id=user.id,
        token_hash=token_hash,
        expires_at=datetime.now() + timedelta(minutes=10)
    )

    db.add(reset_record)
    db.commit()

    return {
        "success": True,
        "message": "OTP verified successfully.",
        "reset_token": reset_token
    }


@router.post("/reset-password", response_model=MessageResponse)
async def reset_password(
    request: ResetPasswordRequest,
    db: Session = Depends(get_db)
):
    """Set a new password after successful OTP verification."""

    if len(request.new_password) < 8:
        raise HTTPException(
            status_code=400,
            detail="Password must contain at least 8 characters."
        )

    token_hash = hashlib.sha256(
        request.reset_token.encode("utf-8")
    ).hexdigest()

    reset_record = db.query(models.PasswordResetToken).filter(
        models.PasswordResetToken.token_hash == token_hash,
        models.PasswordResetToken.is_used == False,
        models.PasswordResetToken.expires_at > datetime.now()
    ).with_for_update().first()

    if not reset_record:
        raise HTTPException(
            status_code=400,
            detail="Invalid or expired password reset session. Please start again."
        )

    user = db.query(models.User).filter(
        models.User.id == reset_record.user_id
    ).with_for_update().first()

    if not user:
        raise HTTPException(
            status_code=404,
            detail="User account not found."
        )

    # Hash the new password using your existing bcrypt context.
    user.password_hash = pwd_context.hash(request.new_password)

    # Make the reset token unusable.
    reset_record.is_used = True

    db.commit()

    return MessageResponse(
        message="Password reset successfully. Please log in with your new password.",
        success=True
    )

@router.get("/check-user/{email}")
async def check_user(email: str, db: Session = Depends(get_db)):
    """Check if user exists in database (debug endpoint)"""
    from urllib.parse import unquote
    
    decoded_email = unquote(email)
    user = db.query(models.User).filter(models.User.email == decoded_email).first()
    
    if user:
        return {
            "user_exists": True,
            "user_verified": user.is_verified,
            "user_data": {
                "id": user.id,
                "full_name": user.full_name,
                "email": user.email,
                "is_verified": user.is_verified,
                "created_at": str(user.created_at)
            }
        }
    else:
        return {
            "user_exists": False,
            "user_verified": False,
            "user_data": None
        }