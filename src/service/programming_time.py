from src.api.schemas import ProgrammingTimeSchema
from src.repository.base import AbstractRepository


class ProgrammingTimeService:
    def __init__(self, programming_time_repository: AbstractRepository):
        self.programming_time_repository: AbstractRepository = programming_time_repository()

    async def add_programming_time(self, programming_time):
        programming_time = programming_time.model_dump()
        programming_time_id = await self.programming_time_repository.add_one(programming_time)
        return programming_time_id

    async def get_all_programming_time(self):
        programming_time_data = await self.programming_time_repository.get_all()
        result = [ProgrammingTimeSchema.model_validate(row) for row in programming_time_data]
        return result