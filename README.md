# 🤖 AI Career Counselor

A modern, responsive web application that provides personalized career guidance powered by Llama 3 via Ollama. Built with React frontend and FastAPI backend, featuring real-time chat, voice interaction, and session management.

![AI Career Counselor](https://img.shields.io/badge/AI-Career%20Counselor-blue?style=for-the-badge&logo=robot)
![React](https://img.shields.io/badge/React-19.1.0-61DAFB?style=for-the-badge&logo=react)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104+-009688?style=for-the-badge&logo=fastapi)
![Ollama](https://img.shields.io/badge/Ollama-Llama%203-FF6B6B?style=for-the-badge)

## ✨ Features

### 🎯 Core Functionality
- **AI-Powered Career Guidance**: Get personalized career advice using Llama 3
- **Real-time Chat Interface**: Stream responses for faster interaction
- **Voice Integration**: Speech-to-text and text-to-speech capabilities
- **Session Management**: Save and load chat history
- **Dark/Light Theme**: Toggle between themes for better user experience

### 📱 Responsive Design
- **Mobile-First**: Fully responsive design for all devices
- **Touch-Friendly**: Optimized for mobile and tablet interactions
- **Cross-Platform**: Works seamlessly on desktop, tablet, and mobile
- **Modern UI**: Clean, intuitive interface with smooth animations

### 🔧 Technical Features
- **Streaming Responses**: Real-time AI response streaming
- **Session Persistence**: SQLite database for chat history
- **CORS Enabled**: Cross-origin resource sharing for development
- **RESTful API**: Well-structured backend endpoints
- **Error Handling**: Comprehensive error management

## 🚀 Quick Start

### Prerequisites

- **Python 3.8+**
- **Node.js 16+**
- **Ollama** with Llama 3 model installed

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/ai-career-counselor.git
   cd ai-career-counselor
   ```

2. **Install Ollama and Llama 3**
   ```bash
   # Install Ollama (visit https://ollama.ai for installation)
   ollama pull llama3
   ```

3. **Setup Backend**
   ```bash
   cd Backend
   pip install -r requirements.txt
   python main.py
   ```

4. **Setup Frontend**
   ```bash
   cd frontend
   npm install
   npm start
   ```

5. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Docs: http://localhost:8000/docs

## 🏗️ Project Structure

```
ai-career-counselor/
├── Backend/
│   ├── main.py              # FastAPI backend server
│   ├── requirements.txt     # Python dependencies
│   └── chat_history.db      # SQLite database (auto-created)
├── frontend/
│   ├── public/
│   │   ├── index.html       # Main HTML template
│   │   └── sounds/          # Audio files for UX
│   ├── src/
│   │   ├── App.js           # Main React component
│   │   ├── App.css          # Responsive styling
│   │   └── index.js         # React entry point
│   ├── package.json         # Node.js dependencies
│   └── README.md           # Frontend documentation
└── README.md               # This file
```

## 🔧 API Documentation

### Endpoints

#### Chat Endpoints
- `POST /chat` - Send message and get AI response
- `POST /chat/stream` - Stream AI response in real-time

#### Session Management
- `GET /chat/sessions` - Get all chat sessions
- `POST /chat/sessions` - Create new chat session
- `GET /chat/sessions/{session_id}` - Get specific session
- `PUT /chat/sessions/{session_id}` - Update session
- `DELETE /chat/sessions/{session_id}` - Delete session

### Request/Response Examples

**Send Message:**
```json
POST /chat
{
  "message": "What career path should I choose?"
}
```

**Response:**
```json
{
  "response": "Based on your interests and skills, I recommend exploring..."
}
```

## 🎨 UI/UX Features

### Responsive Design
- **Mobile-First**: Optimized for mobile devices
- **Breakpoints**: 768px (tablet), 480px (mobile)
- **Touch-Friendly**: 44px+ touch targets
- **Smooth Scrolling**: iOS-optimized scrolling

### Interactive Elements
- **Voice Input**: Speech-to-text integration
- **Text-to-Speech**: Audio feedback for responses
- **Theme Toggle**: Dark/light mode switching
- **Session History**: Easy access to previous conversations

### Accessibility
- **Keyboard Navigation**: Full keyboard support
- **Screen Reader**: ARIA labels and semantic HTML
- **High Contrast**: Accessible color schemes
- **Focus Management**: Clear focus indicators

## 🛠️ Development

### Backend Development
```bash
cd Backend
# Install dependencies
pip install -r requirements.txt

# Run development server
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend Development
```bash
cd frontend
# Install dependencies
npm install

# Start development server
npm start
```

### Environment Variables
Create a `.env` file in the Backend directory:
```env
OLLAMA_BASE_URL=http://localhost:11434
OLLAMA_MODEL=llama3
```

## 🚀 Deployment

### Docker Deployment
```bash
# Build and run with Docker Compose
docker-compose up -d
```

### Manual Deployment
1. **Backend**: Deploy FastAPI to your preferred hosting service
2. **Frontend**: Build and deploy React app to static hosting
3. **Database**: Ensure SQLite database is accessible

### Production Considerations
- Set up proper CORS origins
- Configure HTTPS
- Set up database backups
- Monitor API usage and performance

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

### Development Setup
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Ollama** for providing the Llama 3 model
- **FastAPI** for the excellent Python web framework
- **React** for the powerful frontend library
- **OpenAI** for inspiration in AI chat interfaces

## 📞 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/yourusername/ai-career-counselor/issues) page
2. Create a new issue with detailed information
3. Contact the maintainers

## 🔮 Roadmap

- [ ] Multi-language support
- [ ] Advanced analytics dashboard
- [ ] Integration with job boards
- [ ] Resume analysis features
- [ ] Career path visualization
- [ ] Export chat history
- [ ] User authentication
- [ ] Advanced AI models integration

---

**Made with ❤️ for career guidance and AI innovation**
