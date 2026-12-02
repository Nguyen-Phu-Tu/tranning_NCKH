from fastapi import HTTPException, status
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from app.core.security import create_access_token, hash_password, unauthorized, verify_password

from . import repository
from .models import User
from .schemas import TokenResponse, UserLoginRequest, UserRegisterRequest, UserResponse


def _check_available(db: Session, username: str, email: str) -> None:
    if repository.get_by_username(db, username) is not None:
        raise HTTPException(status.HTTP_409_CONFLICT, "Username already registered")
    if repository.get_by_email(db, email) is not None:
        raise HTTPException(status.HTTP_409_CONFLICT, "Email already registered")


def register(db: Session, request: UserRegisterRequest) -> User:
    _check_available(db, request.username, request.email)
    hashed = hash_password(request.password.get_secret_value())
    try:
        user = repository.create(db, request.username, request.email, hashed)
        db.commit()
    except IntegrityError:
        db.rollback()
        # Another transaction may have registered the username or email after our check.
        _check_available(db, request.username, request.email)
        raise
    return user


def login(db: Session, request: UserLoginRequest) -> TokenResponse:
    user = repository.get_by_username(db, request.username)
    if user is None or not verify_password(request.password.get_secret_value(), user.hashed_password):
        raise unauthorized("Invalid username or password")
    return TokenResponse(access_token=create_access_token(user.id), user=UserResponse.model_validate(user))
