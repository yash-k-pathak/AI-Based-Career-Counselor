import React, { useEffect, useMemo, useRef, useState } from 'react';
import './App.css';

function App() {
  const [messages, setMessages] = useState([
    {
      from: 'bot',
      text: '👋 Hello! I am your AI Career Counselor. Ask me anything about your career path.',
      time: new Date().toLocaleTimeString()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTTS, setIsTTS] = useState(true);
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [streaming, setStreaming] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [currentSessionId, setCurrentSessionId] = useState(null);
  const [chatSessions, setChatSessions] = useState([]);
  const [showHistory, setShowHistory] = useState(false);

  const mediaRecorderRef = useRef(null);
  const recognitionRef = useRef(null);
  const chatBoxRef = useRef(null);
  const sendAudioRef = useRef(null);
  const recvAudioRef = useRef(null);
  const errorAudioRef = useRef(null);

  // Load theme and chat sessions on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setIsDarkMode(savedTheme === 'dark');
    }
    loadChatSessions();
  }, []);

  useEffect(() => {
    if (chatBoxRef.current) {
      chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
    }
  }, [messages, loading, streaming]);

  // Apply theme to body
  useEffect(() => {
    document.body.className = isDarkMode ? 'dark-theme' : 'light-theme';
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  }, [isDarkMode]);

  // Chat History Functions
  const loadChatSessions = async () => {
    try {
      const response = await fetch('http://localhost:8000/chat/sessions');
      const sessions = await response.json();
      setChatSessions(sessions);
    } catch (error) {
      console.error('Failed to load chat sessions:', error);
    }
  };

  const saveCurrentSession = async () => {
    if (messages.length <= 1) return; // Don't save if only initial message
    
    const sessionData = {
      title: messages[1]?.text?.substring(0, 50) + '...' || 'New Chat',
      messages: messages.map(msg => ({
        role: msg.from,
        content: msg.text,
        timestamp: msg.time
      }))
    };

    try {
      if (currentSessionId) {
        // Update existing session
        await fetch(`http://localhost:8000/chat/sessions/${currentSessionId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: sessionData.messages })
        });
      } else {
        // Create new session
        const response = await fetch('http://localhost:8000/chat/sessions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(sessionData)
        });
        const newSession = await response.json();
        setCurrentSessionId(newSession.id);
      }
      loadChatSessions();
    } catch (error) {
      console.error('Failed to save session:', error);
    }
  };

  const loadSession = async (sessionId) => {
    try {
      const response = await fetch(`http://localhost:8000/chat/sessions/${sessionId}`);
      const session = await response.json();
      
      const loadedMessages = session.messages.map(msg => ({
        from: msg.role,
        text: msg.content,
        time: msg.timestamp
      }));
      
      setMessages(loadedMessages);
      setCurrentSessionId(sessionId);
      setShowHistory(false);
    } catch (error) {
      console.error('Failed to load session:', error);
    }
  };

  const deleteSession = async (sessionId) => {
    try {
      await fetch(`http://localhost:8000/chat/sessions/${sessionId}`, {
        method: 'DELETE'
      });
      loadChatSessions();
      if (currentSessionId === sessionId) {
        setCurrentSessionId(null);
        setMessages([{
          from: 'bot',
          text: '👋 Hello! I am your AI Career Counselor. Ask me anything about your career path.',
          time: new Date().toLocaleTimeString()
        }]);
      }
    } catch (error) {
      console.error('Failed to delete session:', error);
    }
  };

  const startNewChat = () => {
    setCurrentSessionId(null);
    setMessages([{
      from: 'bot',
      text: '👋 Hello! I am your AI Career Counselor. Ask me anything about your career path.',
      time: new Date().toLocaleTimeString()
    }]);
    setShowHistory(false);
  };

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = {
      from: 'user',
      text: input,
      time: new Date().toLocaleTimeString()
    };

    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);
    try { if (sendAudioRef.current) { sendAudioRef.current.currentTime = 0; sendAudioRef.current.play(); } } catch {}

    try {
      setStreaming(true);
      // Streaming endpoint for faster perceived response
      const res = await fetch('http://localhost:8000/chat/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input })
      });

      if (!res.ok || !res.body) {
        const fallback = await fetch('http://localhost:8000/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: input })
        });
        const data = await fallback.json();
        handleBotResponse(data.response);
      } else {
        const reader = res.body.getReader();
        const decoder = new TextDecoder('utf-8');
        let botText = '';
        let started = false;
        // create placeholder bot message and update incrementally
        setMessages((prev) => [
          ...prev,
          { from: 'bot', text: '', time: new Date().toLocaleTimeString(), _streaming: true }
        ]);
        while (true) {
          const { value, done } = await reader.read();
          if (done) break;
          botText += decoder.decode(value, { stream: true });
          if (!started && botText.trim().length > 0) {
            started = true;
            try { if (recvAudioRef.current) { recvAudioRef.current.currentTime = 0; recvAudioRef.current.play(); } } catch {}
          }
          setMessages((prev) => {
            const updated = [...prev];
            const idx = updated.findIndex((m) => m._streaming);
            if (idx !== -1) {
              updated[idx] = { ...updated[idx], text: botText };
            }
            return updated;
          });
        }
        // finalize streaming message
        setMessages((prev) => {
          const updated = [...prev];
          const idx = updated.findIndex((m) => m._streaming);
          if (idx !== -1) {
            updated[idx] = { from: 'bot', text: updated[idx].text, time: new Date().toLocaleTimeString() };
          }
          return updated;
        });
        if (isTTS && 'speechSynthesis' in window) {
          const utterance = new SpeechSynthesisUtterance(botText);
          utterance.lang = 'en-US';
          window.speechSynthesis.speak(utterance);
        }
      }
    } catch (err) {
      try { if (errorAudioRef.current) { errorAudioRef.current.currentTime = 0; errorAudioRef.current.play(); } } catch {}
      handleBotResponse('❌ Error connecting to server.');
    }

    setInput('');
    setLoading(false);
    setStreaming(false);
    
    // Auto-save session after sending message
    setTimeout(saveCurrentSession, 1000);
  };

  const handleBotResponse = (text) => {
    const botMessage = {
      from: 'bot',
      text,
      time: new Date().toLocaleTimeString()
    };

    setMessages((prev) => [...prev, botMessage]);

    if (isTTS && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  };

  // Web Speech API - Speech to Text (dictation)
  const toggleMic = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Speech Recognition not supported in this browser. Try Chrome/Edge.');
      return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!recognitionRef.current) {
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => setListening(true);
      recognition.onend = () => setListening(false);
      recognition.onerror = () => setListening(false);
      recognition.onresult = (event) => {
        let transcript = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          transcript += event.results[i][0].transcript;
        }
        setInput((prev) => `${prev ? prev + ' ' : ''}${transcript.trim()}`);
      };
      recognitionRef.current = recognition;
    }
    if (listening) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.start();
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  };

  return (
    <div className="app-container">
      <h1>AI Career Counselor</h1>
      <div className="subtitle">Personalized guidance powered by Llama 3 via Ollama</div>

      {/* hidden audio elements for UX cues */}
      <audio ref={sendAudioRef} src="/sent.mp3" preload="auto" />
      <audio ref={recvAudioRef} src="/receive.mp3" preload="auto" />
      <audio ref={errorAudioRef} src="/error.mp3" preload="auto" />

      <div className="toggle-container">
        <div className="brand">
          <button className="icon-button" onClick={() => setShowHistory(!showHistory)} title="Chat History">
            📚
          </button>
          <button className="icon-button" onClick={startNewChat} title="New Chat">
            ➕
          </button>
          <span className="badge">Beta</span>
        </div>
        <div className="controls">
          <button className="icon-button" onClick={() => setIsDarkMode(!isDarkMode)} title="Toggle Theme">
            {isDarkMode ? '☀️' : '🌙'}
          </button>
          <label>
            🔊 TTS
            <input
              aria-label="Toggle text-to-speech"
              type="checkbox"
              checked={isTTS}
              onChange={() => setIsTTS(!isTTS)}
              style={{ marginLeft: '8px' }}
            />
          </label>
        </div>
      </div>

      {showHistory && (
        <div className="history-panel">
          <h3>Chat History</h3>
          <div className="sessions-list">
            {chatSessions.map((session) => (
              <div key={session.id} className="session-item">
                <div className="session-content" onClick={() => loadSession(session.id)}>
                  <div className="session-title">{session.title}</div>
                  <div className="session-date">{new Date(session.updated_at).toLocaleDateString()}</div>
                </div>
                <button 
                  className="delete-btn" 
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteSession(session.id);
                  }}
                  title="Delete session"
                >
                  🗑️
                </button>
              </div>
            ))}
            {chatSessions.length === 0 && (
              <div className="no-sessions">No chat history yet</div>
            )}
          </div>
        </div>
      )}

      <div ref={chatBoxRef} className="chat-box">
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.from}`}>
            <div className={`bubble ${msg.from}`}>
              {msg.text}
              <div className="timestamp">{msg.time}</div>
            </div>
          </div>
        ))}
        {(loading || streaming) && (
          <div className="message bot">
            <div className="bubble bot">⏳ Typing...</div>
          </div>
        )}
      </div>

      <div className="input-box">
        <button className="icon-button" onClick={toggleMic} aria-pressed={listening} title="Dictate">
          {listening ? '🎙️' : '🎤'}
        </button>
        <input
          type="text"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button onClick={sendMessage} disabled={loading || streaming}>{(loading || streaming) ? 'Sending...' : 'Send'}</button>
      </div>
    </div>
  );
}

export default App;
