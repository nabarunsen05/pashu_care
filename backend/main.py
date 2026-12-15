from datetime import date, datetime, timedelta
from typing import Optional
from uuid import uuid4

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from sqlalchemy import Boolean, Column, Date, DateTime, Float, ForeignKey, Integer, String, Text, create_engine
from sqlalchemy.orm import Session, declarative_base, relationship, sessionmaker

DATABASE_URL = "sqlite:///./pashucare.db"
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(bind=engine)
Base = declarative_base()


class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, nullable=False)
    password = Column(String, nullable=False)
    role = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)


class Animal(Base):
    __tablename__ = "animals"
    id = Column(Integer, primary_key=True)
    animal_id = Column(String, unique=True, nullable=False)
    name = Column(String)
    animal_type = Column(String, nullable=False)
    breed = Column(String)
    age = Column(Integer)
    gender = Column(String)
    location = Column(String)
    health_condition = Column(String, default="Healthy")
    medical_history = Column(Text)
    last_vaccination = Column(Date)
    owner_id = Column(Integer, ForeignKey("users.id"))
    created_at = Column(DateTime, default=datetime.utcnow)


class HealthRecord(Base):
    __tablename__ = "health_records"
    id = Column(Integer, primary_key=True)
    animal_id = Column(Integer, ForeignKey("animals.id"))
    condition = Column(String)
    symptoms = Column(Text)
    risk_level = Column(String)
    notes = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)


class VaccinationRecord(Base):
    __tablename__ = "vaccination_records"
    id = Column(Integer, primary_key=True)
    animal_id = Column(Integer, ForeignKey("animals.id"))
    vaccine_name = Column(String, nullable=False)
    vaccination_date = Column(Date)
    due_date = Column(Date, nullable=False)
    veterinarian = Column(String)
    notes = Column(Text)
    created_at = Column(DateTime, default=datetime.utcnow)


class Appointment(Base):
    __tablename__ = "appointments"
    id = Column(Integer, primary_key=True)
    animal_id = Column(Integer, ForeignKey("animals.id"))
    farmer_id = Column(Integer, ForeignKey("users.id"))
    veterinarian = Column(String)
    appointment_date = Column(DateTime)
    status = Column(String, default="Pending")
    location = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)


class Notification(Base):
    __tablename__ = "notifications"
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    title = Column(String, nullable=False)
    message = Column(Text)
    type = Column(String)
    is_read = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)


class AnimalCreate(BaseModel):
    name: Optional[str] = None
    animal_type: str
    breed: Optional[str] = None
    age: Optional[int] = None
    gender: Optional[str] = None
    location: Optional[str] = None
    health_condition: str = "Healthy"
    medical_history: Optional[str] = None
    last_vaccination: Optional[date] = None
    owner_id: Optional[int] = None


class AnimalUpdate(BaseModel):
    name: Optional[str] = None
    animal_type: str = "Cow"
    breed: Optional[str] = None
    age: Optional[int] = None
    gender: Optional[str] = None
    location: Optional[str] = None
    health_condition: Optional[str] = None
    medical_history: Optional[str] = None


class VaccinationCreate(BaseModel):
    animal_id: int
    vaccine_name: str
    vaccination_date: date
    due_date: date
    veterinarian: Optional[str] = None
    notes: Optional[str] = None


class HealthAnalysis(BaseModel):
    animal_type: str
    age: int
    breed: Optional[str] = None
    health_condition: str
    symptoms: list[str] = []
    medical_history: Optional[str] = None
    vaccination_history: Optional[str] = None


class ScheduleItem(BaseModel):
    animal_id: int
    animal_type: str
    priority: str
    due_date: date


class ScheduleRequest(BaseModel):
    items: list[ScheduleItem]
    location: str
    preferred_dates: list[date]
    time_slots: list[str]
    veterinarian: str = "Dr. Meera Sharma"


Base.metadata.create_all(engine)
app = FastAPI(title="PashuCare Quantum API", version="1.0.0")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_credentials=True, allow_methods=["*"], allow_headers=["*"])


def db():
    return SessionLocal()


@app.on_event("startup")
def seed_data():
    s = db()
    if s.query(User).first():
        s.close()
        return
    users = [
        User(name="Arjun Patel", email="farmer@demo.com", password="Demo@123", role="farmer"),
        User(name="Dr. Meera Sharma", email="vet@demo.com", password="Demo@123", role="veterinarian"),
        User(name="PashuCare Admin", email="admin@demo.com", password="Demo@123", role="admin"),
    ]
    s.add_all(users)
    s.flush()
    animals = [
        Animal(animal_id="PC-001", name="Ganga", animal_type="Cow", breed="Gir", age=4, gender="Female", location="Patna Farm", health_condition="Healthy", medical_history="No major illness", last_vaccination=date.today()-timedelta(days=45), owner_id=users[0].id),
        Animal(animal_id="PC-002", name="Nandi", animal_type="Buffalo", breed="Murrah", age=5, gender="Male", location="Patna Farm", health_condition="Observation", medical_history="Minor hoof injury", last_vaccination=date.today()-timedelta(days=90), owner_id=users[0].id),
        Animal(animal_id="PC-003", name="Lali", animal_type="Goat", breed="Jamunapari", age=2, gender="Female", location="Green Valley", health_condition="Needs Attention", medical_history="Previous digestive disorder", last_vaccination=date.today()-timedelta(days=150), owner_id=users[0].id),
    ]
    s.add_all(animals)
    s.flush()
    s.add_all([
        VaccinationRecord(animal_id=animals[0].id, vaccine_name="FMD Vaccine", vaccination_date=date.today()-timedelta(days=45), due_date=date.today()+timedelta(days=15)),
        VaccinationRecord(animal_id=animals[1].id, vaccine_name="HS Vaccine", vaccination_date=date.today()-timedelta(days=120), due_date=date.today()-timedelta(days=5)),
        VaccinationRecord(animal_id=animals[2].id, vaccine_name="PPR Vaccine", vaccination_date=date.today()-timedelta(days=180), due_date=date.today()+timedelta(days=7)),
    ])
    s.add_all([
        Appointment(animal_id=animals[0].id, farmer_id=users[0].id, veterinarian="Dr. Meera Sharma", appointment_date=datetime.now()+timedelta(days=3), status="Confirmed", location="Patna Farm"),
        Notification(user_id=users[0].id, title="Vaccination due soon", message="FMD vaccination for Ganga is due in 15 days.", type="vaccination"),
        Notification(user_id=users[0].id, title="Overdue vaccination", message="HS vaccination for Nandi is overdue.", type="alert"),
    ])
    s.commit()
    s.close()


@app.post("/api/auth/login")
def login(payload: dict):
    s = db()
    user = s.query(User).filter(User.email == payload.get("email"), User.password == payload.get("password")).first()
    s.close()
    if not user:
        raise HTTPException(401, "Invalid email or password")
    return {"id": user.id, "name": user.name, "email": user.email, "role": user.role}


@app.post("/api/auth/register")
def register(payload: dict):
    s = db()
    if s.query(User).filter(User.email == payload.get("email")).first():
        s.close()
        raise HTTPException(409, "Email is already registered")
    user = User(name=payload["name"], email=payload["email"], password=payload["password"], role=payload.get("role", "farmer"))
    s.add(user)
    s.commit()
    s.refresh(user)
    result = {"id": user.id, "name": user.name, "email": user.email, "role": user.role}
    s.close()
    return result


@app.get("/api/stats")
def stats():
    s = db()
    today = date.today()
    result = {
        "farmers": s.query(User).filter(User.role == "farmer").count(),
        "veterinarians": s.query(User).filter(User.role == "veterinarian").count(),
        "animals": s.query(Animal).count(),
        "appointments": s.query(Appointment).count(),
        "healthy": s.query(Animal).filter(Animal.health_condition == "Healthy").count(),
        "observation": s.query(Animal).filter(Animal.health_condition != "Healthy").count(),
        "upcoming_vaccinations": s.query(VaccinationRecord).filter(VaccinationRecord.due_date >= today).count(),
        "overdue_vaccinations": s.query(VaccinationRecord).filter(VaccinationRecord.due_date < today).count(),
    }
    s.close()
    return result


@app.get("/api/animals")
def animals():
    s = db()
    rows = s.query(Animal).all()
    result = [dict(id=a.id, animal_id=a.animal_id, name=a.name, animal_type=a.animal_type, breed=a.breed, age=a.age, gender=a.gender, location=a.location, health_condition=a.health_condition, medical_history=a.medical_history, last_vaccination=a.last_vaccination.isoformat() if a.last_vaccination else None) for a in rows]
    s.close()
    return result


@app.post("/api/animals", status_code=201)
def create_animal(payload: AnimalCreate):
    s = db()
    row = Animal(animal_id=f"pending-{uuid4().hex}", **payload.model_dump())
    s.add(row)
    s.flush()
    animal_number = row.id
    while s.query(Animal).filter(Animal.animal_id == f"PC-{animal_number:03d}").first():
        animal_number += 1
    row.animal_id = f"PC-{animal_number:03d}"
    s.commit()
    s.refresh(row)
    s.close()
    return {"id": row.id, "animal_id": row.animal_id}


@app.put("/api/animals/{animal_id}")
def update_animal(animal_id: int, payload: AnimalUpdate):
    s = db()
    row = s.query(Animal).filter(Animal.id == animal_id).first()
    if not row:
        s.close()
        raise HTTPException(404, "Animal not found")
    for field, value in payload.model_dump(exclude_unset=True).items():
        setattr(row, field, value)
    s.commit()
    s.refresh(row)
    result = dict(id=row.id, animal_id=row.animal_id, name=row.name, animal_type=row.animal_type, breed=row.breed, age=row.age, gender=row.gender, location=row.location, health_condition=row.health_condition, medical_history=row.medical_history)
    s.close()
    return result


@app.delete("/api/animals/{animal_id}")
def delete_animal(animal_id: int):
    s = db()
    row = s.query(Animal).filter(Animal.id == animal_id).first()
    if not row:
        s.close()
        raise HTTPException(404, "Animal not found")
    s.delete(row)
    s.commit()
    s.close()
    return {"ok": True}


@app.get("/api/vaccinations")
def vaccinations():
    s = db()
    rows = s.query(VaccinationRecord).all()
    animals = {a.id: a for a in s.query(Animal).all()}
    result = [dict(id=v.id, animal_id=v.animal_id, animal_name=animals.get(v.animal_id).name if animals.get(v.animal_id) else "Unknown", animal_code=animals.get(v.animal_id).animal_id if animals.get(v.animal_id) else "", vaccine_name=v.vaccine_name, vaccination_date=v.vaccination_date.isoformat(), due_date=v.due_date.isoformat(), veterinarian=v.veterinarian, status="Overdue" if v.due_date < date.today() else "Upcoming") for v in rows]
    s.close()
    return result


@app.post("/api/vaccinations", status_code=201)
def create_vaccination(payload: VaccinationCreate):
    s = db()
    if not s.query(Animal).filter(Animal.id == payload.animal_id).first():
        s.close()
        raise HTTPException(404, "Animal not found")
    row = VaccinationRecord(**payload.model_dump())
    s.add(row)
    s.commit()
    s.refresh(row)
    s.close()
    return {"id": row.id}


@app.post("/api/health-analysis")
def health_analysis(payload: HealthAnalysis):
    text = " ".join(payload.symptoms).lower()
    score = 10 if payload.health_condition.lower() != "healthy" else 0
    score += 20 if "fever" in text else 0
    score += 15 if "reduced appetite" in text else 0
    score += 12 if "unusual behaviour" in text else 0
    score += 10 if "reduced activity" in text else 0
    score += 8 if payload.age > 10 else 0
    level = "High" if score >= 40 else "Moderate" if score >= 20 else "Low"
    factors = [f"{symptom}" for symptom in payload.symptoms]
    if payload.health_condition.lower() != "healthy":
        factors.append(f"Current condition: {payload.health_condition}")
    if not factors:
        factors.append("No major symptoms currently reported")
    return {
        "risk_category": level,
        "risk_score": min(score, 100),
        "factors": factors,
        "recommendations": ["Monitor the animal closely"] if level == "Low" else ["Contact a veterinarian promptly", "Isolate if symptoms suggest an infectious condition", "Record temperature and appetite changes"],
        "veterinary_attention_advisable": level != "Low",
        "disclaimer": "Prototype/demo assessment using transparent sample rules. It is not a diagnosis and does not replace a professional veterinarian.",
    }


@app.post("/api/scheduling/optimize")
def optimize_schedule(payload: ScheduleRequest):
    priority_rank = {"Critical": 0, "High": 1, "Medium": 2, "Low": 3}
    ordered = sorted(payload.items, key=lambda x: (priority_rank.get(x.priority, 3), x.due_date))
    slots = payload.time_slots or ["09:00", "11:00", "14:00", "16:00"]
    dates = payload.preferred_dates or [date.today()+timedelta(days=i) for i in range(3)]
    assignments = []
    slot_index = 0
    for item in ordered:
        slot_date = dates[slot_index % len(dates)]
        assignments.append({
            "animal_id": item.animal_id,
            "animal_type": item.animal_type,
            "priority": item.priority,
            "assigned_slot": f"{slot_date.isoformat()} at {slots[slot_index % len(slots)]}",
            "veterinarian": payload.veterinarian,
            "farm_location": payload.location,
            "status": "Optimized",
        })
        slot_index += 1
    manual_trips = len(dates)
    optimized_trips = max(1, (len(assignments)+2)//3)
    return {
        "engine": "Quantum-inspired priority balancing (classical prototype)",
        "quantum_execution": False,
        "assignments": assignments,
        "comparison": {"manual_trips": manual_trips, "optimized_trips": optimized_trips, "estimated_travel_reduction": f"{max(0, round((1-optimized_trips/manual_trips)*100))}%"},
    }


@app.get("/api/notifications")
def notifications():
    s = db()
    rows = s.query(Notification).order_by(Notification.created_at.desc()).all()
    result = [dict(id=n.id, title=n.title, message=n.message, type=n.type, is_read=n.is_read, created_at=n.created_at.isoformat()) for n in rows]
    s.close()
    return result
