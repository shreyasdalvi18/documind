
import pymupdf


def extract_text_from_pdf(pdf_path: str):
    """Extract text from each PDF page."""

    document = pymupdf.open(pdf_path)

    pages = []

    for page_number, page in enumerate(document, start=1):
        text = page.get_text("text").strip()

        if text:
            pages.append({
                "page_number": page_number,
                "text": text
            })

    document.close()

    return pages


def split_text_into_chunks(text: str, chunk_size: int = 1000, overlap: int = 200):
    """Split text into overlapping chunks."""

    chunks = []
    start = 0

    while start < len(text):
        end = start + chunk_size

        chunk = text[start:end].strip()

        if chunk:
            chunks.append(chunk)

        start += chunk_size - overlap

    return chunks


def process_pdf(pdf_path: str):
    """Extract PDF text and split it into chunks."""

    pages = extract_text_from_pdf(pdf_path)

    all_chunks = []

    for page in pages:
        chunks = split_text_into_chunks(page["text"])

        for chunk in chunks:
            all_chunks.append({
                "page_number": page["page_number"],
                "chunk_text": chunk
            })

    return all_chunks
