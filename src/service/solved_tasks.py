from src.api.schemas import SolvedTaskAdd, FilterSolvedTask, SolvedTaskSchema
from src.repository.base import AbstractRepository


class SolvedTasksService:
    def __init__(self, solved_task_repository: AbstractRepository):
        self.solved_task_repository: AbstractRepository = solved_task_repository()

    async def add_solved_task(self, solved_task: SolvedTaskAdd):
        solved_task_dict = solved_task.model_dump()
        solved_task_id = await self.solved_task_repository.add_one(solved_task_dict)
        return solved_task_id

    async def get_all_solved_tasks(self):
        solved_tasks_data = await self.solved_task_repository.get_all()
        result = [SolvedTaskSchema.model_validate(row) for row in solved_tasks_data]
        return result
