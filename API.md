# API Documentation

## Overview

The AI Career Counselor API is built with FastAPI and provides endpoints for chat functionality and session management. The API uses SQLite for data persistence and integrates with Ollama for AI responses.

## Base URL
```
http://localhost:8000
```

## Authentication
Currently, no authentication is required. All endpoints are publicly accessible.

## Endpoints

### Chat Endpoints

#### Send Message
**POST** `/chat`

Send a message to the AI and receive a response.

**Request Body:**
```json
{
  "message": "What career path should I choose for software development?"
}
```

**Response:**
```json
{
  "response": "Based on your interest in software development, I recommend exploring..."
}
```

**Status Codes:**
- `200` - Success
- `422` - Validation Error
- `500` - Internal Server Error

#### Stream Chat Response
**POST** `/chat/stream`

Send a message and receive a streaming response for real-time interaction.

**Request Body:**
```json
{
  "message": "Tell me about career opportunities in AI"
}
```

**Response:**
```
data: {"chunk": "Based on your question about AI careers..."}
data: {"chunk": " there are several exciting opportunities..."}
data: [DONE]
```

**Status Codes:**
- `200` - Success (Streaming)
- `422` - Validation Error
- `500` - Internal Server Error

### Session Management

#### Get All Sessions
**GET** `/chat/sessions`

Retrieve all chat sessions.

**Response:**
```json
[
  {
    "id": "uuid-string",
    "title": "Career Guidance Session",
    "messages": [
      {
        "role": "user",
        "content": "What should I study?",
        "timestamp": "2024-01-01T12:00:00"
      }
    ],
    "created_at": "2024-01-01T12:00:00",
    "updated_at": "2024-01-01T12:30:00"
  }
]
```

#### Create New Session
**POST** `/chat/sessions`

Create a new chat session.

**Request Body:**
```json
{
  "title": "New Career Discussion",
  "messages": [
    {
      "role": "user",
      "content": "Hello, I need career advice",
      "timestamp": "2024-01-01T12:00:00"
    }
  ]
}
```

**Response:**
```json
{
  "id": "uuid-string",
  "title": "New Career Discussion",
  "messages": [...],
  "created_at": "2024-01-01T12:00:00",
  "updated_at": "2024-01-01T12:00:00"
}
```

#### Get Specific Session
**GET** `/chat/sessions/{session_id}`

Retrieve a specific chat session by ID.

**Parameters:**
- `session_id` (string): UUID of the session

**Response:**
```json
{
  "id": "uuid-string",
  "title": "Career Guidance Session",
  "messages": [...],
  "created_at": "2024-01-01T12:00:00",
  "updated_at": "2024-01-01T12:30:00"
}
```

#### Update Session
**PUT** `/chat/sessions/{session_id}`

Update an existing chat session.

**Parameters:**
- `session_id` (string): UUID of the session

**Request Body:**
```json
{
  "title": "Updated Session Title",
  "messages": [
    {
      "role": "user",
      "content": "Updated message",
      "timestamp": "2024-01-01T12:00:00"
    }
  ]
}
```

**Response:**
```json
{
  "id": "uuid-string",
  "title": "Updated Session Title",
  "messages": [...],
  "created_at": "2024-01-01T12:00:00",
  "updated_at": "2024-01-01T12:45:00"
}
```

#### Delete Session
**DELETE** `/chat/sessions/{session_id}`

Delete a chat session.

**Parameters:**
- `session_id` (string): UUID of the session

**Response:**
```json
{
  "message": "Session deleted successfully"
}
```

## Data Models

### ChatMessage
```json
{
  "role": "user" | "bot",
  "content": "string",
  "timestamp": "string (ISO 8601)"
}
```

### ChatSession
```json
{
  "id": "string (UUID)",
  "title": "string",
  "messages": "ChatMessage[]",
  "created_at": "string (ISO 8601)",
  "updated_at": "string (ISO 8601)"
}
```

### Query
```json
{
  "message": "string"
}
```

## Error Responses

### Validation Error (422)
```json
{
  "detail": [
    {
      "loc": ["body", "message"],
      "msg": "field required",
      "type": "value_error.missing"
    }
  ]
}
```

### Not Found (404)
```json
{
  "detail": "Session not found"
}
```

### Internal Server Error (500)
```json
{
  "detail": "Internal server error"
}
```

## Rate Limiting

Currently, no rate limiting is implemented. Consider implementing rate limiting for production use.

## CORS

CORS is enabled for all origins (`*`) for development. In production, configure specific origins:

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://yourdomain.com"],
    allow_credentials=True,
    allow_methods=["GET", "POST", "PUT", "DELETE"],
    allow_headers=["*"],
)
```

## WebSocket Support

WebSocket support can be added for real-time bidirectional communication:

```python
@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    # Handle WebSocket communication
```

## Testing

### Using curl

**Send a message:**
```bash
curl -X POST "http://localhost:8000/chat" \
  -H "Content-Type: application/json" \
  -d '{"message": "What career should I choose?"}'
```

**Get all sessions:**
```bash
curl -X GET "http://localhost:8000/chat/sessions"
```

### Using Python requests

```python
import requests

# Send message
response = requests.post(
    "http://localhost:8000/chat",
    json={"message": "Career advice please"}
)
print(response.json())

# Get sessions
sessions = requests.get("http://localhost:8000/chat/sessions")
print(sessions.json())
```

## Interactive API Documentation

FastAPI automatically generates interactive API documentation:

- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## Health Check

Add a health check endpoint:

```python
@app.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.now().isoformat()}
```

## Monitoring and Logging

Consider adding:
- Request/response logging
- Performance metrics
- Error tracking
- Health monitoring

## Security Considerations

For production deployment:
- Implement authentication
- Add rate limiting
- Use HTTPS
- Validate and sanitize inputs
- Implement proper error handling
- Add request logging
