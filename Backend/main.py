from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import Response
from dotenv import load_dotenv
import requests
import tempfile
import os

# --------------------------------------------------
# Load environment variables
# --------------------------------------------------
load_dotenv()

UNSTRACT_API_KEY = os.getenv("UNSTRACT_API_KEY")
UNSTRACT_WORKFLOW_URL = os.getenv("UNSTRACT_WORKFLOW_URL")

if not UNSTRACT_API_KEY or not UNSTRACT_WORKFLOW_URL:
    raise RuntimeError("Missing UNSTRACT_API_KEY or UNSTRACT_WORKFLOW_URL in .env")

# --------------------------------------------------
# FastAPI app
# --------------------------------------------------
app = FastAPI(title="Caleir Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # restrict in production
    allow_methods=["*"],
    allow_headers=["*"],
)

# --------------------------------------------------
# Helper: Call Unstract
# --------------------------------------------------

def call_unstract(file_path: str) -> dict:
    headers = {
        "Authorization": f"Bearer {UNSTRACT_API_KEY}"
    }

    with open(file_path, "rb") as f:
        response = requests.post(
            UNSTRACT_WORKFLOW_URL,
            headers=headers,
            files={"file": f},
            timeout=180
        )

    print("UNSTRACT STATUS:", response.status_code)
    print("UNSTRACT RESPONSE:", response.text)

    if response.status_code != 200:
        raise HTTPException(
            status_code=502,
            detail=f"Unstract error: {response.text}"
        )

    return response.json()


# --------------------------------------------------
# API endpoint
# --------------------------------------------------

@app.post("/process")
async def process_timetable(file: UploadFile = File(...)):
    if not file.filename:
        raise HTTPException(status_code=400, detail="No file uploaded")

    # Save uploaded file temporarily
    try:
        with tempfile.NamedTemporaryFile(delete=False) as tmp:
            tmp.write(await file.read())
            tmp_path = tmp.name
    except Exception:
        raise HTTPException(status_code=500, detail="Failed to save uploaded file")

    try:
        # Send file to Unstract workflow
        result = call_unstract(tmp_path)

        # EXPECTATION:
        # Unstract returns copy-paste-ready ICS text
        # Example:
        # { "ics": "BEGIN:VCALENDAR\n...\nEND:VCALENDAR" }

        ics_text = result.get("ics")

        if not ics_text or not ics_text.startswith("BEGIN:VCALENDAR"):
            raise HTTPException(
                status_code=500,
                detail="Workflow did not return valid .ics content"
            )

        # Return ICS directly
        return Response(
            content=ics_text,
            media_type="text/calendar",
            headers={
                "Content-Disposition": "attachment; filename=caleir_timetable.ics"
            }
        )

    finally:
        if os.path.exists(tmp_path):
            os.unlink(tmp_path)
