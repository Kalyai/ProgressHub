from typing import Annotated

from fastapi import APIRouter, Depends

from src.api.dependecies import create_solved_tasks_service, create_programming_time_service
from src.api.schemas import SolvedTaskAdd, ProgrammingTimeAdd, FilterProgrammingTime
from src.service.programming_time import ProgrammingTimeService
from src.service.solved_tasks import SolvedTasksService

router = APIRouter()

@router.post('/add_task')
async def AddSolvedTask(
        data: SolvedTaskAdd,
        solved_task_service: Annotated[SolvedTasksService, Depends(create_solved_tasks_service)]
):
    solved_task_id = await solved_task_service.add_solved_task(data)
    return {'id': solved_task_id}


@router.get('/get_tasks')
async def GetAllSolvedTasks(
        solved_task_service: Annotated[SolvedTasksService, Depends(create_solved_tasks_service)]
):
    solved_tasks_data = await solved_task_service.get_all_solved_tasks()
    return solved_tasks_data

@router.post('/add_programming')
async def AddProgrammingTime(
        data: ProgrammingTimeAdd,
        programming_time_service: Annotated[ProgrammingTimeService, Depends(create_programming_time_service)]
):
    programming_time_id = await programming_time_service.add_programming_time(data)
    return {'id': programming_time_id}

@router.get('/get_programming')
async def GetAllProgrammingTime(
        programming_time_service: Annotated[ProgrammingTimeService, Depends(create_programming_time_service)]
):
    programming_time_data = await programming_time_service.get_all_programming_time()
    return programming_time_data
