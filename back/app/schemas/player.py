from pydantic import BaseModel, Field
from typing import Optional

# Esto define cómo se ve un jugador al entrar o salir de la API
class PlayerBase(BaseModel):
    name: str = Field(..., example="Gerard Bataller")
    dorsal: int = Field(..., ge=1, le=99, example=10)
    position: str = Field(..., example="Centrocampista")
    team_id: Optional[int] = Field(None, example=1)

class PlayerCreate(PlayerBase):
    pass  # Datos necesarios para crear (los mismos de la base)

class Player(PlayerBase):
    id: int  # El jugador real en el sistema ya tiene un ID único

    class Config:
        from_attributes = True