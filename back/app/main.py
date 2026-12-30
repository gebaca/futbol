from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.v1.endpoints import players  # Importamos el archivo de jugadores

app = FastAPI(
    title="Football Academy SaaS API",
    description="Backend de alto rendimiento con arquitectura modular",
    version="1.0.0"
)

# Seguridad CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Incluimos las rutas de jugadores bajo el prefijo /api/v1/players
app.include_router(players.router, prefix="/api/v1/players", tags=["Players"])

@app.get("/")
def read_root():
    return {"status": "online", "version": "1.0.0"}