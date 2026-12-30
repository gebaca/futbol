from fastapi import APIRouter, HTTPException
from typing import List
from app.schemas.player import Player, PlayerCreate

router = APIRouter()

# Nuestra "Falsa Base de Datos" en memoria RAM
TEMP_PLAYERS_DB = [
    {"id": 1, "name": "Leo Messi", "dorsal": 10, "position": "Delantero", "team_id": 1},
    {"id": 2, "name": "Andrés Iniesta", "dorsal": 8, "position": "Centrocampista", "team_id": 1}
]

@router.get("/", response_model=List[Player])
def get_players():
    """Obtiene la lista de todos los jugadores de la academia"""
    return TEMP_PLAYERS_DB

@router.post("/", response_model=Player, status_code=201)
def create_player(player_in: PlayerCreate):
    """Registra un nuevo jugador aplicando la validación del esquema"""
    new_id = max([p["id"] for p in TEMP_PLAYERS_DB], default=0) + 1
    
    # Transformamos el esquema de Pydantic en un diccionario de Python
    new_player = player_in.model_dump()
    new_player["id"] = new_id
    
    TEMP_PLAYERS_DB.append(new_player)
    return new_player