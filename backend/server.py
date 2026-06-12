from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI(title="Shefali Business System API")
api_router = APIRouter(prefix="/api")


# ---------- Models ----------
class Inquiry(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: str
    subject: Optional[str] = ""
    message: str
    product_interest: Optional[str] = ""
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class InquiryCreate(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    phone: str = Field(min_length=6, max_length=20)
    subject: Optional[str] = ""
    message: str = Field(min_length=5, max_length=2000)
    product_interest: Optional[str] = ""


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {
        "message": "Shefali Business System API",
        "company": "Shefali Business System",
        "experience_years": 23,
    }


@api_router.get("/health")
async def health():
    return {"status": "ok", "time": datetime.now(timezone.utc).isoformat()}


@api_router.post("/inquiries", response_model=Inquiry)
async def create_inquiry(payload: InquiryCreate):
    inquiry = Inquiry(**payload.model_dump())
    doc = inquiry.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    try:
        await db.inquiries.insert_one(doc)
    except Exception as e:
        logger.error(f"Failed to save inquiry: {e}")
        raise HTTPException(status_code=500, detail="Could not save inquiry")
    return inquiry


@api_router.get("/inquiries", response_model=List[Inquiry])
async def list_inquiries(limit: int = 100):
    docs = await db.inquiries.find({}, {"_id": 0}).sort("created_at", -1).to_list(limit)
    for d in docs:
        if isinstance(d.get('created_at'), str):
            try:
                d['created_at'] = datetime.fromisoformat(d['created_at'])
            except Exception:
                d['created_at'] = datetime.now(timezone.utc)
    return docs


@api_router.get("/company")
async def get_company():
    return {
        "name": "Shefali Business System",
        "owner": "Vishnu Sharma",
        "phones": [
            "+91 9810207518",
            "+91 8527597365",
            "0120-2787518",
            "0120-4347518",
        ],
        "whatsapp": "+919810207518",
        "email": "shefalibusinesssystem@gmail.com",
        "address": "P-81, Ground Floor, Sector-23, Sanjay Nagar, Ghaziabad, Uttar Pradesh, India",
        "gstin": "09AXBPS8087R1Z9",
        "experience_years": 23,
        "brands": ["RISO", "Konica Minolta", "Kyocera", "Vivitek", "BenQ", "Epson"],
    }


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
