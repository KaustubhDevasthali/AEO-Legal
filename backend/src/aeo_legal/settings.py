from dataclasses import dataclass
from os import getenv


@dataclass(frozen=True)
class Settings:
    environment: str = "development"

    @classmethod
    def from_environment(cls) -> "Settings":
        return cls(environment=getenv("AEO_ENVIRONMENT", "development"))
