from sqlalchemy import Column, Integer, String, DateTime, func

from src.database.base import Base


class SolvedTasks(Base):
    __tablename__ = 'solved_tasks'

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    tag = Column(String(63), default='other')
    minutes = Column(Integer, default=None, nullable=True)
    created_at = Column(DateTime, server_default=func.now())

    def __repr__(self):
        return f"<SolvedTasks(id={self.id}, name='{self.name}', tag='{self.tag}')>"



class ProgrammingTime(Base):
    __tablename__ = 'programming_time'

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    minutes = Column(Integer, nullable=False)
    tag = Column(String(63), default='other')
    created_at = Column(DateTime, server_default=func.now())

    def __repr__(self):
        return f"<ProgrammingTime(id={self.id}, name='{self.name}', time={self.time_seconds}s, tag='{self.tag}')>"
