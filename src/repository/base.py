from abc import ABC, abstractmethod

from sqlalchemy import insert, select

from src.api.schemas import SolvedTaskSchema
from src.database.session import async_session_maker


class AbstractRepository(ABC):
    @abstractmethod
    async def add_one(self, data):
        raise NotImplementedError()

    @abstractmethod
    async def get_all(self):
        raise NotImplementedError()


class SQLAlchemyRepository(AbstractRepository):
    model = None

    async def add_one(self, values: dict):
        async with async_session_maker() as session:
            stmt = insert(self.model).values(**values).returning(self.model.id)
            result = await session.execute(stmt)
            await session.commit()
            return result.scalar_one()

    async def get_all(self):
        async with async_session_maker() as session:
            stmt = select(self.model)
            table = await session.execute(stmt)
            return table.scalars().all()
