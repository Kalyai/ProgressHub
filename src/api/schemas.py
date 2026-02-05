from datetime import datetime

from pydantic import BaseModel, Field


class SolvedTaskSchema(BaseModel):
    id: int = Field(...)
    name: str = Field(..., max_length=255)
    tag: str = Field(default='other', max_length=63)
    minutes: int | None = Field(default=None, gt=0)
    created_at: datetime = Field(default=datetime.min, gt=0)

    class Config:
        from_attributes = True

class SolvedTaskAdd(BaseModel):
    name: str = Field(..., max_length=255)
    tag: str = Field(default='other', max_length=63)
    minutes: int | None = Field(default=None, gt=0)

class FilterSolvedTask(BaseModel):
    name: str = Field(default='', max_length=255)
    tag: str = Field(default='other', max_length=63)
    created_at: datetime = Field(default=datetime.min, gt=0)

class ProgrammingTimeSchema(BaseModel):
    id: int = Field(...)
    name: str = Field(..., max_length=255)
    minutes: int = Field(..., gt=0)
    tag: str = Field(default='other', max_length=63)
    created_at: datetime = Field(default=datetime.min, gt=0)

    class Config:
        from_attributes = True

class ProgrammingTimeAdd(BaseModel):
    name: str = Field(..., max_length=255)
    minutes: int = Field(..., gt=0)
    tag: str = Field(default='other', max_length=63)

class FilterProgrammingTime(BaseModel):
    name: str = Field(default='', max_length=255)
    tag: str = Field(default='other', max_length=63)
    created_at: datetime = Field(default=datetime.min, gt=0)
