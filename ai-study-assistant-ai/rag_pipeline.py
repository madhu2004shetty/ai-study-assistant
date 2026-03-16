from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import Chroma
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_community.llms import Ollama

embedding = HuggingFaceEmbeddings()

vector_db = Chroma(
    persist_directory="chroma_db",
    embedding_function=embedding
)

llm = Ollama(model="llama3")


def process_pdf(file_path):

    loader = PyPDFLoader(file_path)
    documents = loader.load()

    text_splitter = RecursiveCharacterTextSplitter(
        chunk_size=500,
        chunk_overlap=50
    )

    docs = text_splitter.split_documents(documents)

    vector_db.add_documents(docs)
    vector_db.persist()


def ask_question(query):

    retriever = vector_db.as_retriever()

    docs = retriever.invoke(query)
    context = "\n".join([doc.page_content for doc in docs])

    prompt = f"""
    Answer the question using the context below.

    Context:
    {context}

    Question:
    {query}
    """

    response = llm.invoke(prompt)

    return response