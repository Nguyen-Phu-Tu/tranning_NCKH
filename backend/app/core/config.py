"""Environment settings shared by the backend."""

import os


DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./traffic.db")
# Stable across local reloads. Deployments supply their own signing key.
SECRET_KEY = os.getenv("SECRET_KEY") or "dev-secret-key-smart-traffic-2026"
if os.getenv("APP_ENV") == "production" and (len(SECRET_KEY) < 32 or SECRET_KEY.startswith("dev-secret-")):
    raise ValueError("Set a private SECRET_KEY of at least 32 characters for production")
CORS_ORIGINS = [s.strip() for s in os.getenv(
    "CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173"
).split(",") if s.strip()]
ALGORITHM = os.getenv("ALGORITHM", "HS256")
ACCESS_TOKEN_EXPIRE_MINUTES = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "1440"))
if ACCESS_TOKEN_EXPIRE_MINUTES <= 0:
    raise ValueError("ACCESS_TOKEN_EXPIRE_MINUTES must be a positive integer")
