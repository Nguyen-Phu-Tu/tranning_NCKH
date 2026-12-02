from typing import Annotated

from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import get_current_user

from . import service
from .models import User
from .schemas import TokenResponse, UserLoginRequest, UserRegisterRequest, UserResponse


router = APIRouter(prefix="/api/v1/auth", tags=["auth"])
Database = Annotated[Session, Depends(get_db)]


@router.post("/register", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
def register(request: UserRegisterRequest, db: Database) -> User:
    return service.register(db, request)


@router.post("/login", response_model=TokenResponse)
def login(request: UserLoginRequest, db: Database) -> TokenResponse:
    return service.login(db, request)


@router.get("/me", response_model=UserResponse)
def me(user: Annotated[User, Depends(get_current_user)]) -> User:
    return user
