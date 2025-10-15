# Deployment Guide

This guide covers various deployment options for the AI Career Counselor application.

## 🚀 Deployment Options

### 1. Local Development
### 2. Docker Deployment
### 3. Cloud Deployment
### 4. Production Considerations

## 🏠 Local Development

### Prerequisites
- Python 3.8+
- Node.js 16+
- Ollama with Llama 3

### Setup
```bash
# Clone repository
git clone https://github.com/yourusername/ai-career-counselor.git
cd ai-career-counselor

# Backend setup
cd Backend
pip install -r requirements.txt
python main.py

# Frontend setup (new terminal)
cd frontend
npm install
npm start
```

## 🐳 Docker Deployment

### Dockerfile for Backend
```dockerfile
FROM python:3.9-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

### Dockerfile for Frontend
```dockerfile
FROM node:16-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

RUN npm run build

FROM nginx:alpine
COPY --from=0 /app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### Docker Compose
```yaml
version: '3.8'

services:
  backend:
    build: ./Backend
    ports:
      - "8000:8000"
    environment:
      - OLLAMA_BASE_URL=http://ollama:11434
    depends_on:
      - ollama

  frontend:
    build: ./frontend
    ports:
      - "3000:80"
    depends_on:
      - backend

  ollama:
    image: ollama/ollama:latest
    ports:
      - "11434:11434"
    volumes:
      - ollama_data:/root/.ollama
    environment:
      - OLLAMA_HOST=0.0.0.0

volumes:
  ollama_data:
```

### Deploy with Docker
```bash
# Build and start services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

## ☁️ Cloud Deployment

### AWS Deployment

#### Using AWS App Runner
1. **Create App Runner Service**
   - Connect to GitHub repository
   - Configure build settings
   - Set environment variables

2. **Environment Variables**
   ```env
   OLLAMA_BASE_URL=https://your-ollama-endpoint
   OLLAMA_MODEL=llama3
   ```

3. **Build Configuration**
   ```yaml
   version: 1.0
   runtime: python3
   build:
     commands:
       build:
         - pip install -r requirements.txt
   run:
     runtime-version: 3.9
     command: uvicorn main:app --host 0.0.0.0 --port 8000
   ```

#### Using AWS EC2
1. **Launch EC2 Instance**
   - Choose Ubuntu 20.04 LTS
   - Configure security groups
   - Install dependencies

2. **Setup Script**
   ```bash
   #!/bin/bash
   sudo apt update
   sudo apt install -y python3-pip nodejs npm nginx
   
   # Install Ollama
   curl -fsSL https://ollama.ai/install.sh | sh
   ollama pull llama3
   
   # Setup application
   git clone https://github.com/yourusername/ai-career-counselor.git
   cd ai-career-counselor/Backend
   pip install -r requirements.txt
   
   # Setup frontend
   cd ../frontend
   npm install
   npm run build
   
   # Configure nginx
   sudo cp nginx.conf /etc/nginx/sites-available/ai-career-counselor
   sudo ln -s /etc/nginx/sites-available/ai-career-counselor /etc/nginx/sites-enabled/
   sudo systemctl restart nginx
   ```

### Google Cloud Platform

#### Using Cloud Run
1. **Create Cloud Run Service**
   ```bash
   # Build and deploy
   gcloud builds submit --tag gcr.io/PROJECT_ID/ai-career-counselor
   gcloud run deploy --image gcr.io/PROJECT_ID/ai-career-counselor --platform managed
   ```

2. **Cloud Run Configuration**
   ```yaml
   apiVersion: serving.knative.dev/v1
   kind: Service
   metadata:
     name: ai-career-counselor
   spec:
     template:
       spec:
         containers:
         - image: gcr.io/PROJECT_ID/ai-career-counselor
           ports:
           - containerPort: 8000
           env:
           - name: OLLAMA_BASE_URL
             value: "https://your-ollama-endpoint"
   ```

### Azure Deployment

#### Using Azure Container Instances
1. **Create Container Instance**
   ```bash
   az container create \
     --resource-group myResourceGroup \
     --name ai-career-counselor \
     --image your-registry/ai-career-counselor:latest \
     --ports 8000 \
     --environment-variables OLLAMA_BASE_URL=https://your-ollama-endpoint
   ```

#### Using Azure App Service
1. **Deploy to App Service**
   ```bash
   az webapp create \
     --resource-group myResourceGroup \
     --plan myAppServicePlan \
     --name ai-career-counselor \
     --runtime "PYTHON|3.9"
   ```

## 🔧 Production Configuration

### Environment Variables
```env
# Production settings
ENVIRONMENT=production
DEBUG=false
LOG_LEVEL=info

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/ai_career_counselor

# Ollama
OLLAMA_BASE_URL=https://your-ollama-endpoint
OLLAMA_MODEL=llama3
OLLAMA_API_KEY=your-api-key

# Security
SECRET_KEY=your-secret-key
CORS_ORIGINS=https://yourdomain.com

# Monitoring
SENTRY_DSN=your-sentry-dsn
```

### Nginx Configuration
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    location /api {
        proxy_pass http://localhost:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

### SSL Configuration
```nginx
server {
    listen 443 ssl;
    server_name yourdomain.com;

    ssl_certificate /path/to/certificate.crt;
    ssl_certificate_key /path/to/private.key;

    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

## 📊 Monitoring and Logging

### Application Monitoring
```python
# Add to main.py
import logging
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)

app = FastAPI()

# Add middleware for logging
@app.middleware("http")
async def log_requests(request, call_next):
    start_time = time.time()
    response = await call_next(request)
    process_time = time.time() - start_time
    logging.info(f"{request.method} {request.url} - {response.status_code} - {process_time:.4f}s")
    return response
```

### Health Checks
```python
@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "timestamp": datetime.now().isoformat(),
        "version": "1.0.0"
    }
```

### Database Monitoring
```python
# Add database health check
@app.get("/health/db")
async def database_health():
    try:
        # Test database connection
        conn = sqlite3.connect('chat_history.db')
        cursor = conn.cursor()
        cursor.execute("SELECT 1")
        conn.close()
        return {"status": "healthy", "database": "connected"}
    except Exception as e:
        return {"status": "unhealthy", "error": str(e)}
```

## 🔒 Security Considerations

### Production Security
1. **HTTPS Only**
   - Use SSL certificates
   - Redirect HTTP to HTTPS
   - Set security headers

2. **Authentication**
   - Implement JWT tokens
   - Add rate limiting
   - Use secure session management

3. **Input Validation**
   - Sanitize user inputs
   - Validate API requests
   - Prevent SQL injection

4. **CORS Configuration**
   ```python
   app.add_middleware(
       CORSMiddleware,
       allow_origins=["https://yourdomain.com"],
       allow_credentials=True,
       allow_methods=["GET", "POST"],
       allow_headers=["*"],
   )
   ```

## 📈 Performance Optimization

### Backend Optimization
- Use connection pooling
- Implement caching
- Optimize database queries
- Add compression middleware

### Frontend Optimization
- Enable gzip compression
- Use CDN for static assets
- Implement lazy loading
- Optimize bundle size

## 🚨 Troubleshooting

### Common Issues

1. **Ollama Connection Issues**
   ```bash
   # Check Ollama status
   curl http://localhost:11434/api/tags
   
   # Restart Ollama
   sudo systemctl restart ollama
   ```

2. **Database Issues**
   ```bash
   # Check database file
   ls -la chat_history.db
   
   # Repair database
   sqlite3 chat_history.db ".recover"
   ```

3. **Port Conflicts**
   ```bash
   # Check port usage
   netstat -tulpn | grep :8000
   
   # Kill process
   sudo kill -9 $(lsof -t -i:8000)
   ```

### Log Analysis
```bash
# View application logs
tail -f /var/log/ai-career-counselor/app.log

# View nginx logs
tail -f /var/log/nginx/access.log
tail -f /var/log/nginx/error.log
```

## 📋 Deployment Checklist

- [ ] Environment variables configured
- [ ] Database setup and migrations
- [ ] SSL certificates installed
- [ ] Monitoring configured
- [ ] Backup strategy implemented
- [ ] Security measures in place
- [ ] Performance testing completed
- [ ] Documentation updated
- [ ] Team access configured
- [ ] Rollback plan prepared

## 🔄 CI/CD Pipeline

### GitHub Actions
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v2
    
    - name: Deploy to production
      run: |
        # Your deployment commands
        echo "Deploying to production..."
```

---

For more specific deployment scenarios or issues, please refer to the project's issue tracker or create a new issue.
