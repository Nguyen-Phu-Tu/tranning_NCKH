from datetime import UTC, datetime, timedelta
from typing import Annotated

import bcrypt
import jwt
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.orm import Session

from app.modules.auth import repository
from app.modules.auth.models import User

from . import config
from .database import get_db


bearer_scheme = HTTPBearer(auto_error=False)


def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("ascii")


def verify_password(password: str, hashed_password: str) -> bool:
    try:
        return bcrypt.checkpw(password.encode("utf-8"), hashed_password.encode("ascii"))
    except ValueError:
        # bcrypt rejects inputs longer than 72 bytes.
        return False


def create_access_token(user_id: int) -> str:
    expires = datetime.now(UTC) + timedelta(minutes=config.ACCESS_TOKEN_EXPIRE_MINUTES)
    return jwt.encode({"sub": str(user_id), "exp": expires}, config.SECRET_KEY, algorithm=config.ALGORITHM)


def unauthorized(detail: str) -> HTTPException:
    return HTTPException(status.HTTP_401_UNAUTHORIZED, detail, headers={"WWW-Authenticate": "Bearer"})


def get_current_user(
    credentials: Annotated[HTTPAuthorizationCredentials | None, Depends(bearer_scheme)],
    db: Annotated[Session, Depends(get_db)],
) -> User:
    if credentials is None:
        raise unauthorized("Not authenticated")
    try:
        claims = jwt.decode(
            credentials.credentials, config.SECRET_KEY, algorithms=[config.ALGORITHM],
            options={"require": ["sub", "exp"]},
        )
        subject = claims["sub"]
        if not isinstance(subject, str) or not subject.isascii() or not subject.isdecimal():
            raise ValueError("Invalid subject")
        user_id = int(subject)
        if not 0 < user_id <= 2**63 - 1:
            raise ValueError("Invalid user ID")
    except (jwt.InvalidTokenError, TypeError, ValueError, OverflowError) as exc:
        raise unauthorized("Invalid or expired access token") from exc

    user = repository.get_by_id(db, user_id)
    if user is None:
        raise unauthorized("Invalid or expired access token")
    return user
