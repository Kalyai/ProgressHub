from src.database.models import SolvedTasks
from src.repository.base import SQLAlchemyRepository


class SolvedTasksRepository(SQLAlchemyRepository):
    model = SolvedTasks
