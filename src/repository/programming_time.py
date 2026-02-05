from src.database.models import ProgrammingTime
from src.repository.base import SQLAlchemyRepository


class ProgrammingTimeRepository(SQLAlchemyRepository):
    model = ProgrammingTime
