from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
import requests
import json
import asyncio
import httpx
import sqlite3
import uuid
from datetime import datetime
from typing import List, Optional

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Query(BaseModel):
    message: str

class ChatMessage(BaseModel):
    role: str  # "user" or "bot"
    content: str
    timestamp: str

class ChatSession(BaseModel):
    id: Optional[str] = None
    title: str
    messages: List[ChatMessage]
    created_at: Optional[str] = None
    updated_at: Optional[str] = None

class ChatSessionUpdate(BaseModel):
    title: Optional[str] = None
    messages: Optional[List[ChatMessage]] = None

# Database setup
def init_db():
    conn = sqlite3.connect('chat_history.db')
    cursor = conn.cursor()
    
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS chat_sessions (
            id TEXT PRIMARY KEY,
            title TEXT NOT NULL,
            messages TEXT NOT NULL,
            created_at TEXT NOT NULL,
            updated_at TEXT NOT NULL
        )
    ''')
    
    conn.commit()
    conn.close()

# Initialize database on startup
init_db()

@app.post("/chat")
async def chat(query: Query):
    try:
        # Use async client for better concurrency, even for non-streaming path
        async with httpx.AsyncClient(timeout=60) as client:
            r = await client.post("http://localhost:11434/api/chat", json={
                "model": "llama3",
                "messages": [
                    {"role": "system", "content": "You are an expert career counselor who gives clear, friendly, and helpful advice."},
                    {"role": "user", "content": query.message}
                ],
                "stream": False
            })
            data = r.json()

        # Extracting from Ollama’s chat format
        if "message" in data and "content" in data["message"]:
            return {"response": data["message"]["content"].strip()}
        else:
            return {"response": "Error: Unexpected response format."}

    except Exception as e:
        return {"response": f"Error: {str(e)}"}


@app.post("/chat/stream")
async def chat_stream(query: Query):
    async def generate():
        try:
            async with httpx.AsyncClient(timeout=None) as client:
                async with client.stream(
                    "POST",
                    "http://localhost:11434/api/chat",
                    json={
                        "model": "llama3",
                        "messages": [
                            {"role": "system", "content": "You are an expert career counselor who gives clear, friendly, and helpful advice."},
                            {"role": "user", "content": query.message}
                        ],
                        "stream": True
                    },
                ) as resp:
                    async for line in resp.aiter_lines():
                        if not line:
                            continue
                        try:
                            chunk = json.loads(line)
                        except Exception:
                            continue
                        if chunk.get("done"):
                            break
                        message = chunk.get("message") or {}
                        content = message.get("content")
                        if content:
                            # yield raw text chunks; frontend appends incrementally
                            yield content
        except Exception as exc:
            # surface error to client
            yield f"\n[Error] {str(exc)}"

    return StreamingResponse(generate(), media_type="text/plain")

# Chat History CRUD Operations
@app.get("/chat/sessions", response_model=List[ChatSession])
async def get_chat_sessions():
    """Get all chat sessions"""
    conn = sqlite3.connect('chat_history.db')
    cursor = conn.cursor()
    
    cursor.execute('SELECT * FROM chat_sessions ORDER BY updated_at DESC')
    rows = cursor.fetchall()
    
    sessions = []
    for row in rows:
        id, title, messages_json, created_at, updated_at = row
        messages = json.loads(messages_json)
        sessions.append(ChatSession(
            id=id,
            title=title,
            messages=[ChatMessage(**msg) for msg in messages],
            created_at=created_at,
            updated_at=updated_at
        ))
    
    conn.close()
    return sessions

@app.get("/chat/sessions/{session_id}", response_model=ChatSession)
async def get_chat_session(session_id: str):
    """Get a specific chat session"""
    conn = sqlite3.connect('chat_history.db')
    cursor = conn.cursor()
    
    cursor.execute('SELECT * FROM chat_sessions WHERE id = ?', (session_id,))
    row = cursor.fetchone()
    
    if not row:
        conn.close()
        raise HTTPException(status_code=404, detail="Chat session not found")
    
    id, title, messages_json, created_at, updated_at = row
    messages = json.loads(messages_json)
    
    conn.close()
    return ChatSession(
        id=id,
        title=title,
        messages=[ChatMessage(**msg) for msg in messages],
        created_at=created_at,
        updated_at=updated_at
    )

@app.post("/chat/sessions", response_model=ChatSession)
async def create_chat_session(session: ChatSession):
    """Create a new chat session"""
    session_id = str(uuid.uuid4())
    now = datetime.now().isoformat()
    
    conn = sqlite3.connect('chat_history.db')
    cursor = conn.cursor()
    
    messages_json = json.dumps([msg.dict() for msg in session.messages])
    
    cursor.execute('''
        INSERT INTO chat_sessions (id, title, messages, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?)
    ''', (session_id, session.title, messages_json, now, now))
    
    conn.commit()
    conn.close()
    
    return ChatSession(
        id=session_id,
        title=session.title,
        messages=session.messages,
        created_at=now,
        updated_at=now
    )

@app.put("/chat/sessions/{session_id}", response_model=ChatSession)
async def update_chat_session(session_id: str, session_update: ChatSessionUpdate):
    """Update an existing chat session"""
    conn = sqlite3.connect('chat_history.db')
    cursor = conn.cursor()
    
    # Check if session exists
    cursor.execute('SELECT * FROM chat_sessions WHERE id = ?', (session_id,))
    if not cursor.fetchone():
        conn.close()
        raise HTTPException(status_code=404, detail="Chat session not found")
    
    # Build update query
    update_fields = []
    update_values = []
    
    if session_update.title is not None:
        update_fields.append("title = ?")
        update_values.append(session_update.title)
    
    if session_update.messages is not None:
        update_fields.append("messages = ?")
        update_values.append(json.dumps([msg.dict() for msg in session_update.messages]))
    
    update_fields.append("updated_at = ?")
    update_values.append(datetime.now().isoformat())
    update_values.append(session_id)
    
    cursor.execute(f'''
        UPDATE chat_sessions 
        SET {', '.join(update_fields)}
        WHERE id = ?
    ''', update_values)
    
    conn.commit()
    conn.close()
    
    # Return updated session
    return await get_chat_session(session_id)

@app.delete("/chat/sessions/{session_id}")
async def delete_chat_session(session_id: str):
    """Delete a chat session"""
    conn = sqlite3.connect('chat_history.db')
    cursor = conn.cursor()
    
    cursor.execute('DELETE FROM chat_sessions WHERE id = ?', (session_id,))
    
    if cursor.rowcount == 0:
        conn.close()
        raise HTTPException(status_code=404, detail="Chat session not found")
    
    conn.commit()
    conn.close()
    
    return {"message": "Chat session deleted successfully"}

# Database Access Endpoints
@app.get("/database/info")
async def get_database_info():
    """Get database information and statistics"""
    conn = sqlite3.connect('chat_history.db')
    cursor = conn.cursor()
    
    # Get table info
    cursor.execute("SELECT name FROM sqlite_master WHERE type='table'")
    tables = cursor.fetchall()
    
    # Get session count
    cursor.execute("SELECT COUNT(*) FROM chat_sessions")
    session_count = cursor.fetchone()[0]
    
    # Get total messages
    cursor.execute("SELECT messages FROM chat_sessions")
    all_messages = cursor.fetchall()
    total_messages = 0
    for (messages_json,) in all_messages:
        messages = json.loads(messages_json)
        total_messages += len(messages)
    
    # Get database file size
    import os
    db_size = os.path.getsize('chat_history.db') if os.path.exists('chat_history.db') else 0
    
    conn.close()
    
    return {
        "database_file": "chat_history.db",
        "tables": [table[0] for table in tables],
        "session_count": session_count,
        "total_messages": total_messages,
        "database_size_bytes": db_size,
        "database_size_mb": round(db_size / (1024 * 1024), 2)
    }

@app.get("/database/export")
async def export_database():
    """Export all chat sessions as JSON"""
    conn = sqlite3.connect('chat_history.db')
    cursor = conn.cursor()
    
    cursor.execute('SELECT * FROM chat_sessions ORDER BY created_at DESC')
    rows = cursor.fetchall()
    
    sessions = []
    for row in rows:
        id, title, messages_json, created_at, updated_at = row
        messages = json.loads(messages_json)
        sessions.append({
            "id": id,
            "title": title,
            "messages": messages,
            "created_at": created_at,
            "updated_at": updated_at
        })
    
    conn.close()
    return {"sessions": sessions, "export_date": datetime.now().isoformat()}

@app.get("/database/raw")
async def get_raw_database():
    """Get raw database contents (for debugging)"""
    conn = sqlite3.connect('chat_history.db')
    cursor = conn.cursor()
    
    cursor.execute("SELECT * FROM chat_sessions")
    rows = cursor.fetchall()
    
    # Get column names
    cursor.execute("PRAGMA table_info(chat_sessions)")
    columns = [column[1] for column in cursor.fetchall()]
    
    conn.close()
    
    return {
        "columns": columns,
        "rows": rows,
        "row_count": len(rows)
    }
