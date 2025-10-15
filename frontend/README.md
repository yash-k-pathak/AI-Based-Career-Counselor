# Frontend - AI Career Counselor

React-based frontend application for the AI Career Counselor project.

## 🚀 Features

- **Responsive Design**: Mobile-first approach with desktop compatibility
- **Real-time Chat**: Streaming AI responses for better UX
- **Voice Integration**: Speech-to-text and text-to-speech
- **Session Management**: Save and load chat history
- **Theme Support**: Dark and light mode
- **Touch-Friendly**: Optimized for mobile devices

## 🛠️ Tech Stack

- **React 19.1.0**: Modern React with hooks
- **CSS3**: Responsive styling with mobile-first approach
- **Web Speech API**: Voice recognition and synthesis
- **Fetch API**: HTTP requests to backend
- **Local Storage**: Theme persistence

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 480px
- **Tablet**: 480px - 768px
- **Desktop**: > 768px

### Mobile Features
- Touch-friendly buttons (44px+ minimum)
- Optimized input fields
- Smooth scrolling
- Dynamic viewport height support

## 🎨 UI Components

### Main Components
- **App**: Main application container
- **ChatBox**: Message display area
- **InputBox**: Message input with voice support
- **HistoryPanel**: Session management
- **ToggleContainer**: Controls and settings

### Styling
- **CSS Variables**: Theme support
- **Flexbox Layout**: Responsive design
- **Smooth Animations**: CSS transitions
- **Mobile Optimizations**: Touch interactions

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation
```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

### Development
```bash
# Start with hot reload
npm start

# Run tests
npm test

# Build production bundle
npm run build
```

## 📁 Project Structure

```
frontend/
├── public/
│   ├── index.html          # Main HTML template
│   ├── favicon.ico         # Site icon
│   └── sounds/             # Audio files
│       ├── sent.mp3        # Send sound
│       ├── receive.mp3     # Receive sound
│       └── error.mp3       # Error sound
├── src/
│   ├── App.js              # Main React component
│   ├── App.css             # Responsive styling
│   ├── index.js            # React entry point
│   └── index.css           # Global styles
├── package.json            # Dependencies
└── README.md               # This file
```

## 🎯 Key Features

### Chat Interface
- Real-time message streaming
- Typing indicators
- Message timestamps
- Responsive message bubbles

### Voice Integration
- Speech-to-text input
- Text-to-speech output
- Voice button states
- Audio feedback

### Session Management
- Save chat sessions
- Load previous sessions
- Delete sessions
- Session history panel

### Theme System
- Dark/light mode toggle
- Persistent theme storage
- CSS variable theming
- Smooth transitions

## 📱 Mobile Optimizations

### Touch Interactions
- 44px+ touch targets
- Touch-friendly spacing
- Smooth scrolling
- Tap highlight removal

### Responsive Layout
- Flexible container sizing
- Adaptive padding/margins
- Mobile-first CSS
- Landscape orientation support

### Performance
- Optimized images
- Efficient CSS
- Minimal JavaScript
- Fast loading times

## 🎨 Styling Guidelines

### CSS Architecture
- Mobile-first approach
- CSS variables for theming
- BEM-like naming convention
- Responsive breakpoints

### Color Scheme
- **Dark Theme**: Dark backgrounds with light text
- **Light Theme**: Light backgrounds with dark text
- **Accent Colors**: Blue, purple, pink gradients
- **Status Colors**: Green (success), red (error)

### Typography
- **Font Family**: Segoe UI, system fonts
- **Responsive Sizing**: Scales with screen size
- **Line Height**: Optimized for readability
- **Font Smoothing**: Antialiased rendering

## 🔧 Configuration

### Environment Variables
```env
REACT_APP_API_URL=http://localhost:8000
REACT_APP_WS_URL=ws://localhost:8000/ws
```

### Build Configuration
```json
{
  "homepage": ".",
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  }
}
```

## 🧪 Testing

### Manual Testing
- Test on multiple devices
- Verify responsive design
- Check voice functionality
- Test theme switching

### Browser Testing
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

### Mobile Testing
- iOS Safari
- Android Chrome
- Responsive design tools
- Device emulation

## 🚀 Deployment

### Build Process
```bash
# Create production build
npm run build

# Serve build locally
npx serve -s build

# Deploy to static hosting
# Upload build/ folder to your hosting service
```

### Static Hosting
- **Netlify**: Drag and drop build folder
- **Vercel**: Connect GitHub repository
- **GitHub Pages**: Use gh-pages package
- **AWS S3**: Upload to S3 bucket

### CDN Configuration
```javascript
// Add to public/index.html
<script>
  // CDN configuration
  window.CDN_URL = 'https://your-cdn.com';
</script>
```

## 🔍 Performance

### Optimization Techniques
- Code splitting
- Lazy loading
- Image optimization
- Bundle analysis

### Bundle Analysis
```bash
# Analyze bundle size
npm run build
npx webpack-bundle-analyzer build/static/js/*.js
```

### Performance Metrics
- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1
- **First Input Delay**: < 100ms

## 🐛 Troubleshooting

### Common Issues

1. **Voice Not Working**
   - Check browser permissions
   - Ensure HTTPS in production
   - Test in Chrome/Edge

2. **Styling Issues**
   - Clear browser cache
   - Check CSS specificity
   - Verify responsive breakpoints

3. **API Connection**
   - Verify backend is running
   - Check CORS configuration
   - Test API endpoints

### Debug Tools
```javascript
// Add to App.js for debugging
console.log('App loaded:', new Date().toISOString());
console.log('API URL:', process.env.REACT_APP_API_URL);
```

## 📚 Resources

### Documentation
- [React Documentation](https://reactjs.org/docs)
- [CSS Grid Guide](https://css-tricks.com/snippets/css/complete-guide-grid/)
- [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)

### Tools
- [React Developer Tools](https://chrome.google.com/webstore/detail/react-developer-tools)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse)
- [WebPageTest](https://www.webpagetest.org/)

## 🤝 Contributing

### Development Setup
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

### Code Style
- Use functional components
- Follow React best practices
- Maintain responsive design
- Add comments for complex logic

---

For more information, see the main project README.md