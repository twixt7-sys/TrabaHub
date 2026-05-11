from datetime import date, datetime

from pydantic import BaseModel, ConfigDict, EmailStr, Field


class UserRegister(BaseModel):
    full_name: str = Field(..., min_length=1, max_length=255)
    birthdate: date
    email: EmailStr
    password: str = Field(..., min_length=8, max_length=128)


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


class ForgotPasswordRequest(BaseModel):
    email: EmailStr


class ResetPasswordRequest(BaseModel):
    email: EmailStr
    code: str = Field(..., min_length=4, max_length=20)
    new_password: str = Field(..., min_length=8, max_length=128)


class ProfileRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    full_name: str
    birthdate: date
    gender: str | None
    email: EmailStr
    phone_number: str | None
    home_address: str | None


class ProfileUpdate(BaseModel):
    full_name: str | None = Field(None, min_length=1, max_length=255)
    birthdate: date | None = None
    gender: str | None = Field(None, max_length=50)
    email: EmailStr | None = None
    phone_number: str | None = Field(None, max_length=50)
    home_address: str | None = None
