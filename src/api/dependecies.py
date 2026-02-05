from src.repository.programming_time import ProgrammingTimeRepository
from src.repository.solved_tasks import SolvedTasksRepository
from src.service.programming_time import ProgrammingTimeService
from src.service.solved_tasks import SolvedTasksService


def create_solved_tasks_service():
    return SolvedTasksService(SolvedTasksRepository)

def create_programming_time_service():
    return ProgrammingTimeService(ProgrammingTimeRepository)
