from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from . import models
from .database import get_db
from pydantic import BaseModel
from passlib.context import CryptContext
import random
import smtplib
from email.mime.text import MIMEText
from datetime import datetime, timedelta

router = APIRouter(prefix="/api/auth", tags=["authentication"])

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

class SignupRequest(BaseModel):
    full_name: str
    email: str
    password: str

class LoginRequest(BaseModel):
    email: str
    password: str

@router.post("/signup")
async def signup(request: SignupRequest, db: Session = Depends(get_db)):
    try:
        # Hash password
        hashed = pwd_context.hash(request.password)
        
        # Create user
        new_user = models.User(
            full_name=request.full_name,
            email=request.email,
            password_hash=hashed,
            is_verified=True  # Auto verify for testing
        )
        
        db.add(new_user)
        db.commit()
        
        return {"success": True, "message": "User created"}
    except Exception as e:
        return {"success": False, "error": str(e)}

@router.post("/login")
async def login(request: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.email == request.email).first()
    
    if not user:
        raise HTTPException(status_code=401, detail="User not found")
    
    if not user.password_hash:
        raise HTTPException(status_code=401, detail="No password set")
    
    is_valid = pwd_context.verify(request.password, user.password_hash)
    
    if not is_valid:
        raise HTTPException(status_code=401, detail="Wrong password")
    
    return {"success": True, "full_name": user.full_name}

@router.get("/users")
async def get_users(db: Session = Depends(get_db)):
    users = db.query(models.User).all()
    return [{"email": u.email, "has_password": u.password_hash is not None} for u in users]