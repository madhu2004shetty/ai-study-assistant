# Import FastAPI framework to build an API server
from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
# shutil is used for saving uploaded files to disk
import shutil

# Import our RAG functions that we created earlier
# process_pdf() → reads PDF and stores embeddings
# ask_question() → searches vector DB and asks the AI
from rag_pipeline import process_pdf, ask_question


# ------------------------------------------------
# Create the FastAPI application
# ------------------------------------------------

# This starts the API server
# All endpoints (/upload, /ask) will belong to this app
app = FastAPI()

# Allow Angular frontend to call backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # allow all origins (good for development)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ------------------------------------------------
# API 1 : Upload a PDF file
# ------------------------------------------------

# This endpoint receives a file from the user
# Example request:
# POST http://localhost:8000/upload
# file = dbms.pdf
@app.post("/upload")

async def upload_file(file: UploadFile = File(...)):

    # Create a path where the uploaded file will be stored
    file_path = f"uploads/{file.filename}"

    # Open a file in write mode ("wb" = write binary)
    # This saves the uploaded file to the uploads folder
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    # Process the PDF using our RAG pipeline
    # This will:
    # 1) Read the PDF
    # 2) Split text into chunks
    # 3) Convert chunks to embeddings
    # 4) Store them in the Chroma vector database
    process_pdf(file_path)

    # Send a response back to the client
    return {"message": "File uploaded and processed successfully"}


# ------------------------------------------------
# API 2 : Ask a question to the AI
# ------------------------------------------------

# Example request:
# POST http://localhost:8000/ask
#
# JSON body:
# {
#   "question": "What is normalization?"
# }

@app.post("/ask")

async def ask(data: dict):

    # Extract the question from the JSON body
    question = data["question"]

    # Send the question to our RAG pipeline
    # The pipeline will:
    # 1) convert question → embedding
    # 2) search vector database
    # 3) retrieve relevant chunks
    # 4) send context + question to Llama3
    answer = ask_question(question)

    # Return the answer to the client
    return {"answer": answer}