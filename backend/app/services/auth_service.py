import secrets
import string
from datetime import datetime, timedelta

from sqlalchemy import delete
from sqlalchemy.orm import Session

from app.models import PasswordResetToken, User
from app.schemas.user_schema import UserRegister
from app.utils.email_service import send_password_reset_code
from app.utils.security import create_access_token, hash_password, verify_password


def register_user(db: Session, data: UserRegister) -> User:
    if db.query(User).filter(User.email == data.email).first():
        from fastapi import HTTPException

        raise HTTPException(status_code=400, detail="Email already registered")
    user = User(
        full_name=data.full_name,
        birthdate=data.birthdate,
        email=str(data.email),
        password_hash=hash_password(data.password),
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user


def authenticate(db: Session, email: str, password: str) -> User | None:
    user = db.query(User).filter(User.email == email).first()
    if not user or not verify_password(password, user.password_hash):
        return None
    return user


def issue_token(user: User) -> str:
    return create_access_token(user.id)


def request_password_reset(db: Session, email: str) -> None:
    user = db.query(User).filter(User.email == email).first()
    if not user:
        return
    db.execute(delete(PasswordResetToken).where(PasswordResetToken.user_id == user.id))
    alphabet = string.digits
    code = "".join(secrets.choice(alphabet) for _ in range(6))
    expires = datetime.utcnow() + timedelta(minutes=15)
    token = PasswordResetToken(user_id=user.id, reset_code=code, expires_at=expires)
    db.add(token)
    db.commit()
    send_password_reset_code(email, code)


def reset_password(db: Session, email: str, code: str, new_password: str) -> bool:
    user = db.query(User).filter(User.email == email).first()
    if not user:
        return False
    row = (
        db.query(PasswordResetToken)
        .filter(
            PasswordResetToken.user_id == user.id,
            PasswordResetToken.reset_code == code.strip(),
        )
        .first()
    )
    if not row:
        return False
    if row.expires_at < datetime.utcnow():
        db.delete(row)
        db.commit()
        return False
    user.password_hash = hash_password(new_password)
    db.delete(row)
    db.commit()
    return True
