
import os
import tempfile

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from fastapi.middleware.cors import CORSMiddleware
from supabase import create_client

from services.pdf_processor import process_pdf
from services.embedding_service import generate_embedding

load_dotenv()

app = FastAPI(
    title="DocuMind API",
    description="AI-powered document question-answering platform",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_SECRET_KEY = os.getenv("SUPABASE_SECRET_KEY")

if not SUPABASE_URL or not SUPABASE_SECRET_KEY:
    raise RuntimeError("Supabase environment variables are missing.")

supabase = create_client(SUPABASE_URL, SUPABASE_SECRET_KEY)

security = HTTPBearer()


@app.get("/")
def home():
    return {"message": "Welcome to DocuMind API"}


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "documind"
    }


def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    try:
        response = supabase.auth.get_user(credentials.credentials)

        if not response.user:
            raise HTTPException(
                status_code=401,
                detail="Invalid authentication token"
            )

        return response.user

    except HTTPException:
        raise
    except Exception:
        raise HTTPException(
            status_code=401,
            detail="Authentication failed"
        )


@app.post("/documents/{document_id}/process")
def process_document(
    document_id: str,
    user=Depends(get_current_user)
):
    try:
        # Verify document ownership.
        result = (
            supabase.table("documents")
            .select("id, user_id, file_path")
            .eq("id", document_id)
            .eq("user_id", user.id)
            .maybe_single()
            .execute()
        )

        document = result.data

        if not document:
            raise HTTPException(
                status_code=404,
                detail="Document not found"
            )

        file_path = document["file_path"]

        # Download PDF from private Supabase Storage.
        pdf_bytes = (
            supabase.storage
            .from_("documents")
            .download(file_path)
        )

        # Temporarily save PDF for text extraction.
        temp_path = None

        try:
            with tempfile.NamedTemporaryFile(
                suffix=".pdf",
                delete=False
            ) as temp_file:
                temp_file.write(pdf_bytes)
                temp_path = temp_file.name

            chunks = process_pdf(temp_path)

        finally:
            if temp_path and os.path.exists(temp_path):
                os.remove(temp_path)

        if not chunks:
            raise HTTPException(
                status_code=422,
                detail="No readable text found in this PDF."
            )

        # Generate embeddings and prepare records.
        records = []

        for chunk in chunks:
            embedding = generate_embedding(chunk["chunk_text"])
            print("Generated embedding dimensions:", len(embedding))

            records.append({
                "document_id": document_id,
                "user_id": user.id,
                "chunk_text": chunk["chunk_text"],
                "page_number": chunk["page_number"],
                "embedding": "[" + ",".join(map(str, embedding)) + "]"
            })

        # Remove old chunks after embeddings are ready.
        (
            supabase.table("document_chunks")
            .delete()
            .eq("document_id", document_id)
            .eq("user_id", user.id)
            .execute()
        )

        # Insert chunks and embeddings in batches.
        for start in range(0, len(records), 100):
            batch = records[start:start + 100]

            (
                supabase.table("document_chunks")
                .insert(batch)
                .execute()
            )

        # Update document status.
        (
            supabase.table("documents")
            .update({"status": "processed"})
            .eq("id", document_id)
            .eq("user_id", user.id)
            .execute()
        )

        return {
            "message": "PDF processed successfully",
            "document_id": document_id,
            "total_chunks": len(records),
            "status": "processed"
        }

    except HTTPException:
        raise

    except Exception as error:
        print("PDF processing error:", repr(error))

        raise HTTPException(
            status_code=500,
            detail="PDF processing failed. Check the backend terminal."
        )
