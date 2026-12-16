# from fastapi import FastAPI
# from fastapi.middleware.cors import CORSMiddleware
# from .database import engine, Base
# from .routers import auth

# # Create database tables
# Base.metadata.create_all(bind=engine)

# app = FastAPI(title="Delhi Waqf Property Portal API", version="1.0.0")

# # Configure CORS
# app.add_middleware(
#     CORSMiddleware,
#     allow_origins=["*"],  # For production, replace with specific origins
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )

# # Include routers
# app.include_router(auth.router)

# @app.get("/")
# def root():
#     return {"message": "Welcome to Delhi Waqf Property Portal API"}

# @app.get("/test")
# def test():
#     return {"test": "working"}




from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import engine, Base
from .routers import auth, properties

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Delhi Waqf Property Portal API", version="1.0.0")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router)
app.include_router(properties.router)

@app.get("/")
def root():
    return {"message": "Welcome to Delhi Waqf Property Portal API"}

@app.get("/health")
def health_check():
    return {"status": "healthy"}