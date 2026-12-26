import os

from dotenv import load_dotenv
from google import genai
from google.genai import types

load_dotenv()

api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    raise RuntimeError("GEMINI_API_KEY is missing.")

client = genai.Client(api_key=api_key)


def generate_embedding(text: str):
    """Generate a 768-dimensional embedding for a document chunk."""

    response = client.models.embed_content(
        model="gemini-embedding-2",
        contents=f"title: none | text: {text}",
        config=types.EmbedContentConfig(
            output_dimensionality=768
        )
    )

    return response.embeddings[0].values