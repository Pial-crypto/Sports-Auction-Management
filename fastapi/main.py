import logging
import time
from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from fastapi.middleware.cors import CORSMiddleware
from routers import xgboost
from routers import passbuy
from routers import rf_Cric

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s %(message)s")
logger = logging.getLogger("sports-auction-ml")

app = FastAPI(title="Player Market Value Prediction", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.middleware("http")
async def log_requests(request: Request, call_next):
    start = time.time()
    try:
        response = await call_next(request)
        duration = round((time.time() - start) * 1000, 2)
        logger.info("%s %s -> %s (%sms)", request.method, request.url.path, response.status_code, duration)
        response.headers["X-Process-Time-Ms"] = str(duration)
        return response
    except Exception as exc:
        duration = round((time.time() - start) * 1000, 2)
        logger.exception("Unhandled error on %s %s: %s", request.method, request.url.path, exc)
        return JSONResponse(status_code=500, content={"error": "internal_server_error", "detail": str(exc)})

@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    logger.exception("Unhandled exception: %s", exc)
    return JSONResponse(status_code=500, content={"error": "internal_server_error", "detail": str(exc)})

@app.get("/health")
async def health():
    return {"status": "healthy", "service": "sports-auction-ml", "version": "1.0.0"}

@app.get("/")
async def root():
    return {"message": "Sports Auction ML service", "docs": "/docs"}

app.include_router(xgboost.router)
app.include_router(passbuy.router)
app.include_router(rf_Cric.router)
