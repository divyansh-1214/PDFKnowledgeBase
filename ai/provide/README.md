Quick FastAPI scaffold for PDFKnowledgeBase (ai/provide)

Run (recommended from repository root):

1. Create / activate a virtualenv (optional but recommended):
   python -m venv .venv
   .\.venv\Scripts\activate

2. Install dependencies (uses ai/requirements.txt):
   pip install -r ai\requirements.txt

3. Start the dev server:
   uvicorn ai.provide.main:app --reload --host 0.0.0.0 --port 8000

Endpoints:
- GET  /health            -> {"status":"ok"}
- POST /api/upload-pdf    -> multipart form upload (field name: file). Saves into ai/provide/uploads

CORS is enabled for common local dev origins (localhost:3000, 127.0.0.1:3000, localhost:5173). Adjust origins in main.py as needed.
