from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from market_engine import generate_market_data

app = FastAPI()

# Enable CORS for frontend connection
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/market-data")
def get_market_data(steps: int = 100, start_price: float = 1000):
    """FastAPI endpoint that wraps the market_engine script"""
    return generate_market_data(steps=steps, start_price=start_price)

@app.get("/")
def root():
    return {"message": "Market Engine API is running"}