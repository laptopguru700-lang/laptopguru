from __future__ import annotations

import hashlib
import hmac
import os
import re
import secrets
import time
from contextlib import asynccontextmanager, contextmanager
from datetime import datetime, timezone
from pathlib import Path
from typing import Annotated, Iterator, Mapping

from dotenv import load_dotenv
from fastapi import Depends, FastAPI, HTTPException, Request, Response, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBasic, HTTPBasicCredentials
from pydantic import BaseModel, ConfigDict, Field, field_validator
from sqlalchemy import (
    CheckConstraint,
    Column,
    DateTime,
    Float,
    ForeignKey,
    Index,
    Integer,
    MetaData,
    String,
    Table,
    Text,
    create_engine,
    delete,
    insert,
    select,
    text,
)
from sqlalchemy.engine import Connection
from sqlalchemy.exc import IntegrityError
from sqlalchemy.engine import make_url

BACKEND_DIR = Path(__file__).resolve().parents[1]
load_dotenv(BACKEND_DIR / ".env")

DATABASE_URL = os.getenv("DATABASE_URL")
if not DATABASE_URL:
    raise RuntimeError(
        "DATABASE_URL is missing. Copy backend/.env.example to backend/.env and configure PostgreSQL."
    )
database_url = make_url(DATABASE_URL)
if database_url.get_backend_name() == "sqlite" and database_url.database != ":memory:":
    Path(database_url.database).expanduser().parent.mkdir(parents=True, exist_ok=True)
engine = create_engine(
    database_url,
    pool_pre_ping=True,
    connect_args={"check_same_thread": False}
    if database_url.get_backend_name() == "sqlite"
    else {},
)
metadata = MetaData()
users = Table(
    "users",
    metadata,
    Column("id", Integer, primary_key=True),
    Column("name", String(100), nullable=False),
    Column("phone", String(15), nullable=False, unique=True),
    Column("email", String(254), unique=True),
    Column("password_hash", String(200), nullable=False),
    Column("created_at", DateTime(timezone=True), nullable=False),
)
sessions = Table(
    "sessions",
    metadata,
    Column("token_hash", String(64), primary_key=True),
    Column("user_id", ForeignKey("users.id", ondelete="CASCADE"), nullable=False),
    Column("expires_at", Float, nullable=False),
)
submissions = Table(
    "submissions",
    metadata,
    Column("id", Integer, primary_key=True),
    Column("kind", String(20), nullable=False),
    Column("user_id", ForeignKey("users.id", ondelete="SET NULL")),
    Column("name", String(100)),
    Column("phone", String(15)),
    Column("laptop_model", String(120)),
    Column("message", Text),
    Column("rating", Integer),
    Column("created_at", DateTime(timezone=True), nullable=False),
    CheckConstraint("kind IN ('enquiry', 'feedback')", name="submission_kind_valid"),
    CheckConstraint(
        "rating IS NULL OR rating BETWEEN 1 AND 5",
        name="submission_rating_valid",
    ),
)
Index("submissions_created_at_idx", submissions.c.created_at)
SESSION_COOKIE = "laptop_guru_session"
SESSION_LIFETIME_SECONDS = 60 * 60 * 24 * 14
PASSWORD_SCRYPT_N = 2**14
EMAIL_PATTERN = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")

SITE = {
    "name": "Laptop Guru",
    "phones": ["70044 78225", "78570 13336"],
    "whatsapp": "+91 78570 13336",
    "address": "Shop No. 13A, Saket Plaza, Opp. Federal Bank, Jamal Road, Patna – 1, Bihar",
    "hours": "Monday to Saturday, 10:00 AM to 10:00 PM",
    "map_url": "https://www.google.com/maps/search/?api=1&query=Laptop+Guru+Shop+No+13A+Saket+Plaza+Jamal+Road+Patna",
}

SERVICES = [
    {
        "number": "01",
        "title": "Chip-level repair",
        "description": "Motherboard diagnostics and component-level repair for supported laptops.",
        "image": "/service-chip-level-unsplash.jpg",
    },
    {
        "number": "02",
        "title": "Motherboard repair",
        "description": "Repair support for motherboard faults and related laptop issues.",
        "image": "/service-motherboard-unsplash.jpg",
    },
    {
        "number": "03",
        "title": "Display repair",
        "description": "Help with laptop display problems and screen repair requirements.",
        "image": "/service-display-unsplash.jpg",
    },
    {
        "number": "04",
        "title": "Keyboard service",
        "description": "Get help with unresponsive, damaged or troublesome laptop keyboards.",
        "image": "/service-keyboard-unsplash.jpg",
    },
    {
        "number": "05",
        "title": "Laptop batteries",
        "description": "Battery checks and help with replacement options for your device.",
        "image": "/service-battery-unsplash.jpg",
    },
    {
        "number": "06",
        "title": "Adapters & chargers",
        "description": "Help finding a suitable power adapter for your laptop model.",
        "image": "/service-adapter-laptop-charger-unsplash.jpg",
    },
    {
        "number": "07",
        "title": "MacBook repair",
        "description": "Repair support for Apple MacBooks, including display and keyboard issues.",
        "image": "/service-macbook-unsplash.jpg",
    },
    {
        "number": "08",
        "title": "Laptop upgrades",
        "description": "Ask about upgrade options to make more of your existing laptop.",
        "image": "/service-upgrade-unsplash.jpg",
    },
]

PRICES = [
    {
        "label": "Service charge",
        "amount": 300,
        "terms": ("service charge", "service fee", "servicing", "labour", "labor"),
    },
    {
        "label": "New charger",
        "amount": 400,
        "terms": ("new charger", "charger", "adapter", "power adapter"),
    },
    {"label": "Cable", "amount": 100, "terms": ("cable", "wire")},
]

FAQS = [
    {
        "question": "Which laptop brands do you work with?",
        "answer": "Laptop Guru lists HP, Dell, ASUS, Lenovo and Apple. Share your laptop model when you call or WhatsApp so the shop can guide you.",
    },
    {
        "question": "What kind of repairs can I ask about?",
        "answer": "Services include chip-level and motherboard repairs, displays, keyboards, batteries, adapters, MacBook repairs and laptop upgrades.",
    },
    {
        "question": "Where is the repair centre?",
        "answer": f"Visit {SITE['address']}. Use the directions link below to open the map.",
    },
    {
        "question": "Can I check price or availability before visiting?",
        "answer": "The listed prices are: service charge ₹300, new charger ₹400, and cable ₹100. Other repair or part costs depend on the laptop and issue, so please confirm them with the shop.",
    },
    {
        "question": "Do you repair MacBooks?",
        "answer": "Yes. MacBook repair is listed among Laptop Guru’s services. Contact the shop with your model and issue for guidance.",
    },
    {
        "question": "What are the shop opening hours?",
        "answer": f"The shop is open {SITE['hours']}.",
    },
]

REPAIR_STEPS = [
    "1. Tell us what’s wrong: Call or WhatsApp with the laptop model and the issue you’re seeing.",
    "2. Visit the repair centre: Bring your laptop to Shop No. 13A, Saket Plaza, on Jamal Road.",
    "3. Discuss the next step: Talk through the repair options with the shop before you decide how to proceed.",
]


@contextmanager
def database_connection() -> Iterator[Connection]:
    with engine.begin() as connection:
        yield connection


def initialize_database() -> None:
    metadata.create_all(engine)


@asynccontextmanager
async def lifespan(_: FastAPI):
    initialize_database()
    yield


app = FastAPI(
    title="Laptop Guru API",
    description="Services, chat, customer accounts, enquiries and feedback.",
    version="1.0.0",
    lifespan=lifespan,
)

frontend_origins = [
    origin.strip()
    for origin in os.getenv(
        "FRONTEND_ORIGINS", "http://localhost:3000,http://127.0.0.1:3000"
    ).split(",")
    if origin.strip()
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=frontend_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type", "Authorization"],
)

admin_security = HTTPBasic(auto_error=False)


class RegisterRequest(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    name: str = Field(min_length=2, max_length=100)
    phone: str = Field(min_length=7, max_length=24)
    email: str | None = Field(default=None, max_length=254)
    password: str = Field(min_length=8, max_length=128)

    @field_validator("phone")
    @classmethod
    def normalize_phone(cls, value: str) -> str:
        normalized = re.sub(r"\D", "", value)
        if not 7 <= len(normalized) <= 15:
            raise ValueError("Enter a phone number with 7 to 15 digits.")
        return normalized

    @field_validator("email")
    @classmethod
    def normalize_email(cls, value: str | None) -> str | None:
        if value is None or not value.strip():
            return None
        normalized = value.strip().lower()
        if not EMAIL_PATTERN.fullmatch(normalized):
            raise ValueError("Enter a valid email address.")
        return normalized


class LoginRequest(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    identifier: str = Field(min_length=1, max_length=254)
    password: str = Field(min_length=1, max_length=128)


class EnquiryRequest(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    name: str = Field(min_length=2, max_length=100)
    phone: str = Field(min_length=7, max_length=24)
    laptop_model: str | None = Field(default=None, max_length=120)
    message: str = Field(min_length=5, max_length=2000)

    @field_validator("phone")
    @classmethod
    def normalize_phone(cls, value: str) -> str:
        normalized = re.sub(r"\D", "", value)
        if not 7 <= len(normalized) <= 15:
            raise ValueError("Enter a phone number with 7 to 15 digits.")
        return normalized


class FeedbackRequest(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    rating: int = Field(ge=1, le=5)
    comment: str = Field(default="", max_length=400)


class ChatRequest(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)

    question: str = Field(min_length=1, max_length=500)


def hash_password(password: str) -> str:
    salt = secrets.token_bytes(16)
    password_hash = hashlib.scrypt(
        password.encode("utf-8"),
        salt=salt,
        n=PASSWORD_SCRYPT_N,
        r=8,
        p=1,
        dklen=64,
    )
    return f"scrypt${PASSWORD_SCRYPT_N}${salt.hex()}${password_hash.hex()}"


def verify_password(password: str, stored_hash: str) -> bool:
    try:
        algorithm, n_value, salt_hex, hash_hex = stored_hash.split("$", 3)
        if algorithm != "scrypt":
            return False
        candidate = hashlib.scrypt(
            password.encode("utf-8"),
            salt=bytes.fromhex(salt_hex),
            n=int(n_value),
            r=8,
            p=1,
            dklen=len(bytes.fromhex(hash_hex)),
        )
        return hmac.compare_digest(candidate.hex(), hash_hex)
    except (ValueError, TypeError):
        return False


def public_user(user: Mapping) -> dict:
    return {
        "id": user["id"],
        "name": user["name"],
        "phone": user["phone"],
        "email": user["email"],
        "created_at": user["created_at"],
    }


def session_cookie_settings() -> tuple[str, bool]:
    same_site = os.getenv("COOKIE_SAMESITE", "lax").lower()
    if same_site not in {"lax", "strict", "none"}:
        raise RuntimeError("COOKIE_SAMESITE must be lax, strict or none.")
    secure_cookie = os.getenv("COOKIE_SECURE", "false").lower() == "true"
    if same_site == "none" and not secure_cookie:
        raise RuntimeError("COOKIE_SECURE=true is required with COOKIE_SAMESITE=none.")
    return same_site, secure_cookie


def create_session(user_id: int, response: Response) -> None:
    same_site, secure_cookie = session_cookie_settings()
    token = secrets.token_urlsafe(32)
    expires_at = time.time() + SESSION_LIFETIME_SECONDS
    with database_connection() as connection:
        connection.execute(delete(sessions).where(sessions.c.expires_at <= time.time()))
        connection.execute(
            insert(sessions).values(
                token_hash=hashlib.sha256(token.encode()).hexdigest(),
                user_id=user_id,
                expires_at=expires_at,
            )
        )
    response.set_cookie(
        key=SESSION_COOKIE,
        value=token,
        max_age=SESSION_LIFETIME_SECONDS,
        httponly=True,
        secure=secure_cookie,
        samesite=same_site,
        path="/",
    )


def find_session_user(request: Request) -> dict | None:
    token = request.cookies.get(SESSION_COOKIE)
    if not token:
        return None
    token_hash = hashlib.sha256(token.encode()).hexdigest()
    with database_connection() as connection:
        statement = (
            select(
                users.c.id,
                users.c.name,
                users.c.phone,
                users.c.email,
                users.c.created_at,
            )
            .select_from(sessions.join(users, users.c.id == sessions.c.user_id))
            .where(
                sessions.c.token_hash == token_hash,
                sessions.c.expires_at > time.time(),
            )
        )
        row = connection.execute(statement).mappings().first()
    return public_user(row) if row else None


def require_admin(
    credentials: Annotated[HTTPBasicCredentials | None, Depends(admin_security)],
) -> None:
    expected_username = os.getenv("ADMIN_USERNAME", "")
    expected_password = os.getenv("ADMIN_PASSWORD", "")
    if not expected_username or len(expected_password) < 16:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail="Owner access is not configured. Set ADMIN_USERNAME and a strong ADMIN_PASSWORD.",
        )
    if credentials is None or not (
        hmac.compare_digest(credentials.username, expected_username)
        and hmac.compare_digest(credentials.password, expected_password)
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect owner credentials.",
            headers={"WWW-Authenticate": "Basic"},
        )


def normalize_question(value: str) -> str:
    return re.sub(r"\s+", " ", re.sub(r"[^a-z0-9\s-]", " ", value.lower())).strip()


def contains_any(question: str, terms: tuple[str, ...] | list[str]) -> bool:
    return any(term in question for term in terms)


def chat_reply(raw_question: str) -> dict:
    question = normalize_question(raw_question)
    action = None

    if re.fullmatch(
        r"(hi|hello|hey|namaste|namaskar|good morning|good afternoon|good evening)",
        question,
    ):
        text = "Hello! Ask me about laptop repairs, supported brands, pricing guidance, or the shop location."
    elif contains_any(
        question,
        (
            "opening hours",
            "hours",
            "working hours",
            "timing",
            "what time",
            "when are you open",
            "open now",
            "open",
            "close",
            "closing",
            "monday",
            "saturday",
            "baje",
            "mon to sat",
            "working days",
            "samay",
            "kab khul",
            "khulne",
            "khulta",
            "khulti",
            "kab band",
        ),
    ):
        text = f"The shop is open {SITE['hours']}."
    elif contains_any(question, ("feedback", "review", "rating", "stars")):
        text = "You can rate your shop visit and share a comment on the Feedback page."
        action = {"href": "/feedback", "label": "Rate your visit"}
    elif (
        contains_any(
            question,
            ("price", "pricing", "cost", "quote", "how much", "kitna", "kitne", "kitni", "paisa", "kimat", "keemat", "daam"),
        )
        or re.search(r"\b(charge|charges|fee|fees|rs|inr|rate|rates|\d+)\b", question)
    ):
        requested = [
            item for item in PRICES if contains_any(question, item["terms"])
        ]
        selected = requested or PRICES
        text = "Laptop Guru prices:\n" + "\n".join(
            f"{item['label']}: ₹{item['amount']}" for item in selected
        )
        if not requested:
            text += "\nOther repair or part costs depend on the laptop and issue; please confirm them with the shop."
    elif contains_any(
        question,
        ("location", "address", "where", "direction", "map", "kahan", "pata", "jamal road", "saket plaza"),
    ):
        text = f"The shop is at {SITE['address']}."
        action = {"href": SITE["map_url"], "label": "Open directions"}
    elif contains_any(
        question,
        ("not charging", "wont charge", "won t charge", "charging issue", "charging problem"),
    ):
        text = "For battery or charger problems, share your laptop model and symptoms so the shop can guide you."
        action = {"href": "https://wa.me/917857013336", "label": "Ask on WhatsApp"}
    else:
        topics = [
            (("chip-level", "chip level", "chip repair", "component-level"), 0),
            (("motherboard", "mother board", "mainboard", "board repair", "no power", "not turning on", "not booting"), 1),
            (("display", "screen", "lcd", "panel", "cracked screen"), 2),
            (("keyboard", "key not working", "keys not working"), 3),
            (("battery", "batteries", "battery drain"), 4),
            (("adapter", "charger", "charging cable", "power adapter", "cable", "wire"), 5),
            (("macbook", "mac book"), 6),
            (("upgrade", "ram", "ssd", "storage", "slow laptop"), 7),
        ]
        match = next(
            (SERVICES[index] for terms, index in topics if contains_any(question, terms)),
            None,
        )
        if match:
            text = f"{match['title']}: {match['description']} Share your laptop model and issue for guidance."
            action = {"href": "https://wa.me/917857013336", "label": "Ask on WhatsApp"}
        elif contains_any(
            question,
            ("brand", "brands", "hp", "dell", "asus", "lenovo", "apple", "supported laptop"),
        ):
            text = "Laptop Guru lists HP, Dell, ASUS, Lenovo and Apple. Share your laptop model when you call or WhatsApp so the shop can guide you."
        elif contains_any(question, ("service", "services", "repair", "what do you repair", "what can you fix")):
            text = FAQS[1]["answer"]
        elif contains_any(
            question,
            ("how does it work", "repair process", "steps", "how to book", "appointment", "visit"),
        ):
            text = "\n".join(REPAIR_STEPS)
        elif contains_any(question, ("contact", "call", "phone", "number", "whatsapp", "message")):
            text = f"Call +91 {SITE['phones'][0]} or WhatsApp {SITE['whatsapp']}."
            action = {"href": "https://wa.me/917857013336", "label": "Chat on WhatsApp"}
        else:
            text = "I can help with Laptop Guru’s listed services, supported brands, location, and contact details. For a specific problem, share your laptop model and symptoms with the shop on WhatsApp."
            action = {"href": "https://wa.me/917857013336", "label": "Ask on WhatsApp"}

    return {"text": text, "action": action}


@app.get("/api/health")
def health_check() -> dict:
    with database_connection() as connection:
        connection.execute(text("SELECT 1"))
    return {"status": "ok", "service": "Laptop Guru API"}


@app.get("/api/services")
def get_services() -> dict:
    return {"services": SERVICES}


@app.get("/api/faqs")
def get_faqs() -> dict:
    return {"faqs": FAQS}


@app.get("/api/prices")
def get_prices() -> dict:
    return {
        "prices": [
            {"label": item["label"], "amount": item["amount"]} for item in PRICES
        ]
    }


@app.post("/api/chat")
def answer_chat(request: ChatRequest) -> dict:
    return chat_reply(request.question)


@app.post("/api/auth/register", status_code=status.HTTP_201_CREATED)
def register_account(payload: RegisterRequest, response: Response) -> dict:
    created_at = datetime.now(timezone.utc)
    try:
        with database_connection() as connection:
            cursor = connection.execute(
                insert(users).values(
                    name=payload.name,
                    phone=payload.phone,
                    email=payload.email,
                    password_hash=hash_password(payload.password),
                    created_at=created_at,
                )
            )
            user_id = cursor.inserted_primary_key[0]
    except IntegrityError as error:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with this phone number or email already exists.",
        ) from error

    create_session(user_id, response)
    with database_connection() as connection:
        user = connection.execute(
            select(users.c.id, users.c.name, users.c.phone, users.c.email, users.c.created_at)
            .where(users.c.id == user_id)
        ).mappings().one()
    return {"user": public_user(user)}


@app.post("/api/auth/login")
def login_account(payload: LoginRequest, response: Response) -> dict:
    identifier = payload.identifier.strip()
    if "@" in identifier:
        user_key = identifier.lower()
        statement = select(users).where(users.c.email == user_key)
    else:
        user_key = re.sub(r"\D", "", identifier)
        statement = select(users).where(users.c.phone == user_key)
    with database_connection() as connection:
        user = connection.execute(statement).mappings().first()

    if not user or not verify_password(payload.password, user["password_hash"]):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Phone/email or password is incorrect.",
        )

    create_session(user["id"], response)
    return {"user": public_user(user)}


@app.get("/api/auth/me")
def get_current_account(request: Request) -> dict:
    user = find_session_user(request)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Please sign in to continue.",
        )
    return {"user": user}


@app.post("/api/auth/logout")
def logout_account(request: Request, response: Response) -> dict:
    token = request.cookies.get(SESSION_COOKIE)
    if token:
        with database_connection() as connection:
            connection.execute(
                delete(sessions).where(
                    sessions.c.token_hash == hashlib.sha256(token.encode()).hexdigest()
                )
            )
    same_site, secure_cookie = session_cookie_settings()
    response.delete_cookie(
        key=SESSION_COOKIE,
        httponly=True,
        secure=secure_cookie,
        samesite=same_site,
        path="/",
    )
    return {"message": "Signed out successfully."}


@app.post("/api/enquiries", status_code=status.HTTP_201_CREATED)
def create_enquiry(payload: EnquiryRequest, request: Request) -> dict:
    user = find_session_user(request)
    created_at = datetime.now(timezone.utc)
    with database_connection() as connection:
        cursor = connection.execute(
            insert(submissions).values(
                kind="enquiry",
                user_id=user["id"] if user else None,
                name=payload.name,
                phone=payload.phone,
                laptop_model=payload.laptop_model,
                message=payload.message,
                created_at=created_at,
            )
        )
        submission_id = cursor.inserted_primary_key[0]
    return {
        "id": submission_id,
        "message": "Your repair enquiry has been received.",
    }


@app.post("/api/feedback", status_code=status.HTTP_201_CREATED)
def create_feedback(payload: FeedbackRequest, request: Request) -> dict:
    user = find_session_user(request)
    created_at = datetime.now(timezone.utc)
    with database_connection() as connection:
        cursor = connection.execute(
            insert(submissions).values(
                kind="feedback",
                user_id=user["id"] if user else None,
                message=payload.comment,
                rating=payload.rating,
                created_at=created_at,
            )
        )
        submission_id = cursor.inserted_primary_key[0]
    return {
        "id": submission_id,
        "message": "Thank you. Your feedback has been received.",
    }


@app.get("/api/admin/submissions", dependencies=[Depends(require_admin)])
def get_submissions(
    kind: str | None = None,
    limit: int = 50,
) -> dict:
    if kind not in {None, "enquiry", "feedback"}:
        raise HTTPException(status_code=422, detail="Kind must be enquiry or feedback.")
    if not 1 <= limit <= 100:
        raise HTTPException(status_code=422, detail="Limit must be between 1 and 100.")

    query = select(
        submissions.c.id,
        submissions.c.kind,
        submissions.c.name,
        submissions.c.phone,
        submissions.c.laptop_model,
        submissions.c.message,
        submissions.c.rating,
        submissions.c.created_at,
        users.c.name.label("account_name"),
        users.c.phone.label("account_phone"),
        users.c.email.label("account_email"),
    ).select_from(submissions.outerjoin(users, users.c.id == submissions.c.user_id))
    if kind:
        query = query.where(submissions.c.kind == kind)
    query = query.order_by(submissions.c.id.desc()).limit(limit)

    with database_connection() as connection:
        submission_rows = [
            dict(row)
            for row in connection.execute(query).mappings().all()
        ]
    return {"submissions": submission_rows}
