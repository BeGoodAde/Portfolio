import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import apiService from '../services/apiService';
import './LiveChat.css';

function LiveChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [backendStatus, setBackendStatus] = useState('checking'); // 'checking', 'online', 'offline'
  const [recruiterInfo, setRecruiterInfo] = useState({
    name: '',
    company: '',
    email: ''
  });
  const [chatStarted, setChatStarted] = useState(false);
  const [inactivityTimer, setInactivityTimer] = useState(null);
  const [timeoutWarning, setTimeoutWarning] = useState(false);
  const [notification, setNotification] = useState(null);
  const messagesEndRef = useRef(null);
  const wsRef = useRef(null);
  const navigate = useNavigate();

  const INACTIVITY_TIMEOUT = 2 * 60 * 1000; // 2 minutes in milliseconds
  const WARNING_TIME = 30 * 1000; // Show warning 30 seconds before timeout

  const initializeWebSocket = () => {
    try {
      const handleMessage = (data) => {
        setMessages(prev => [...prev, data]);
        // Send iOS notification for new messages
        if (data.sender !== recruiterInfo.name) {
          sendIOSNotification(data);
        }
      };

      const handleError = (error) => {
        console.error('WebSocket error:', error);
        setIsConnected(false);
        // Fallback to simulation mode
        setTimeout(() => {
          setIsConnected(true);
          console.log('Fallback mode - chat simulation active');
        }, 1000);
      };

      const ws = apiService.connectWebSocket(handleMessage, handleError);
      
      if (ws) {
        ws.onopen = () => {
          setIsConnected(true);
          console.log('WebSocket connected successfully');
        };
        
        ws.onclose = () => {
          setIsConnected(false);
          console.log('WebSocket disconnected');
        };
        
        wsRef.current = ws;
      } else {
        // Immediate fallback if WebSocket creation failed
        setIsConnected(true);
        console.log('Using simulation mode - WebSocket unavailable');
      }
    } catch (error) {
      console.error('Failed to initialize WebSocket:', error);
      // Fallback to simulation mode
      setIsConnected(true);
      console.log('Fallback mode activated');
    }
  };

  useEffect(() => {
    if (isOpen && !wsRef.current) {
      // Check backend health first
      checkBackendHealth();
      // Initialize WebSocket connection
      initializeWebSocket();
    }
    
    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
      // Clean up inactivity timer when component unmounts or chat closes
      if (inactivityTimer) {
        clearTimeout(inactivityTimer);
        setInactivityTimer(null);
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const checkBackendHealth = async () => {
    try {
      setBackendStatus('checking');
      const health = await apiService.healthCheck();
      console.log('Backend health:', health);
      setBackendStatus('online');
      showNotification('Backend connected successfully', 'success');
    } catch (error) {
      console.warn('Backend health check failed:', error);
      setBackendStatus('offline');
      showNotification('Backend unavailable - using demo mode', 'warning');
    }
  };

  const showNotification = (message, type = 'info') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 5000); // Auto-hide after 5 seconds
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Reset inactivity timer
  const resetInactivityTimer = () => {
    if (inactivityTimer) {
      clearTimeout(inactivityTimer);
    }
    setTimeoutWarning(false);
    
    if (chatStarted) {
      // Set warning timer (30 seconds before timeout)
      const warningTimer = setTimeout(() => {
        setTimeoutWarning(true);
      }, INACTIVITY_TIMEOUT - WARNING_TIME);
      
      // Set main timeout timer
      const mainTimer = setTimeout(() => {
        endChatSession();
      }, INACTIVITY_TIMEOUT);
      
      setInactivityTimer(mainTimer);
      
      // Clear warning timer when main timer is set
      return () => clearTimeout(warningTimer);
    }
  };

  // End chat session and redirect
  const endChatSession = () => {
    setMessages(prev => [...prev, {
      id: Date.now(),
      text: "Chat session ended due to inactivity. Thank you for your interest! Feel free to explore my portfolio or start a new chat anytime.",
      sender: 'System',
      timestamp: new Date().toISOString(),
      type: 'received'
    }]);
    
    setTimeout(() => {
      setIsOpen(false);
      setChatStarted(false);
      setMessages([]);
      setRecruiterInfo({ name: '', company: '', email: '' });
      setTimeoutWarning(false);
      if (inactivityTimer) {
        clearTimeout(inactivityTimer);
        setInactivityTimer(null);
      }
      // Redirect to homepage
      navigate('/');
    }, 3000); // Show message for 3 seconds before redirecting
  };

  // Extend chat session
  const extendSession = () => {
    setTimeoutWarning(false);
    resetInactivityTimer();
    setMessages(prev => [...prev, {
      id: Date.now(),
      text: "Chat session extended. I'm still here to help!",
      sender: 'Adelaja',
      timestamp: new Date().toISOString(),
      type: 'received'
    }]);
  };

  const sendIOSNotification = async (message) => {
    try {
      await apiService.sendIOSNotification({
        title: `New message from ${message.sender}`,
        body: message.text,
        badge: 1,
        sound: 'default',
        data: {
          chatId: message.chatId,
          timestamp: message.timestamp
        }
      });
    } catch (error) {
      console.error('Failed to send iOS notification:', error);
      // Don't break the chat if notifications fail
    }
  };

  const startChat = () => {
    if (!recruiterInfo.name || !recruiterInfo.email) {
      alert('Please fill in your name and email to start the chat.');
      return;
    }
    
    setChatStarted(true);
    const welcomeMessage = {
      id: Date.now(),
      text: `Hello ${recruiterInfo.name}! I'm Adelaja Isreal Bolarinwa. Thank you for your interest in discussing opportunities. How can I help you today?`,
      sender: 'Adelaja',
      timestamp: new Date().toISOString(),
      type: 'received'
    };
    
    setMessages([welcomeMessage]);
    
    // Start inactivity timer
    resetInactivityTimer();
    
    // Send notification to developer about new chat
    sendChatStartNotification();
  };

  const sendChatStartNotification = async () => {
    try {
      await apiService.notifyChatStarted({
        recruiterInfo,
        timestamp: new Date().toISOString()
      });
    } catch (error) {
      console.error('Failed to send chat start notification:', error);
      // Don't break the chat if notifications fail
    }
  };

  const sendMessage = () => {
    if (!newMessage.trim()) return;

    const message = {
      id: Date.now(),
      text: newMessage,
      sender: recruiterInfo.name,
      timestamp: new Date().toISOString(),
      type: 'sent'
    };

    setMessages(prev => [...prev, message]);
    
    // Reset inactivity timer when user sends message
    resetInactivityTimer();
    
    // Send via WebSocket
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify(message));
      showNotification('Message sent successfully', 'success');
    } else if (backendStatus === 'offline') {
      showNotification('Message sent (demo mode)', 'info');
    } else {
      showNotification('Connection error - trying to reconnect...', 'warning');
      // Try to reconnect
      setTimeout(() => initializeWebSocket(), 2000);
    }
    
    setNewMessage('');
    
    // Auto-reply simulation (remove in production)
    setTimeout(() => {
      const autoReply = {
        id: Date.now() + 1,
        text: "Thanks for your message! I'll respond shortly. In the meantime, feel free to check out my GitHub projects or download my CV.",
        sender: 'Adelaja',
        timestamp: new Date().toISOString(),
        type: 'received'
      };
      setMessages(prev => [...prev, autoReply]);
      // Reset timer after auto-reply too
      resetInactivityTimer();
    }, 2000);
  };

  const handleKeyPress = (e) => {
    // Reset timer on any keypress activity
    resetInactivityTimer();
    
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        className={`chat-toggle ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        title="Live Chat with Developer"
      >
        {isOpen ? '✕' : '💬'}
        {!isOpen && (
          <span className="chat-badge">
            Live Chat
          </span>
        )}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="chat-window">
          {/* Notification */}
          {notification && (
            <div className={`chat-notification ${notification.type}`}>
              <span>{notification.message}</span>
              <button onClick={() => setNotification(null)}>✕</button>
            </div>
          )}
          
          <div className="chat-header">
            <div className="chat-header-info">
              <h3>Live Chat with Developer</h3>
              <div className="connection-status">
                <span className={`status-indicator ${isConnected ? 'connected' : 'disconnected'}`}></span>
                {isConnected ? 'Connected' : backendStatus === 'offline' ? 'Demo Mode' : 'Connecting...'}
              </div>
            </div>
            <button 
              className="chat-close"
              onClick={() => {
                setIsOpen(false);
                // Clean up timers when chat is manually closed
                if (inactivityTimer) {
                  clearTimeout(inactivityTimer);
                  setInactivityTimer(null);
                }
                setTimeoutWarning(false);
                setChatStarted(false);
                setMessages([]);
              }}
            >
              ✕
            </button>
          </div>

          {!chatStarted ? (
            <div className="chat-intro">
              <div className="intro-header">
                <h4>Start a conversation with Adelaja Isreal Bolarinwa</h4>
                <p>I'm available for immediate discussion about opportunities!</p>
              </div>
              
              <div className="recruiter-form">
                <input
                  type="text"
                  placeholder="Your Name *"
                  value={recruiterInfo.name}
                  onChange={(e) => setRecruiterInfo({...recruiterInfo, name: e.target.value})}
                  className="chat-input"
                />
                <input
                  type="text"
                  placeholder="Company"
                  value={recruiterInfo.company}
                  onChange={(e) => setRecruiterInfo({...recruiterInfo, company: e.target.value})}
                  className="chat-input"
                />
                <input
                  type="email"
                  placeholder="Email Address *"
                  value={recruiterInfo.email}
                  onChange={(e) => setRecruiterInfo({...recruiterInfo, email: e.target.value})}
                  className="chat-input"
                />
                <button 
                  className="start-chat-btn"
                  onClick={startChat}
                >
                  Start Live Chat
                </button>
              </div>
              
              <div className="quick-actions">
                <p>Quick Actions:</p>
                <div className="action-buttons">
                  <a href="/cv" className="action-btn">View CV</a>
                  <a href="/projects" className="action-btn">See Projects</a>
                  <a href="https://github.com/BeGoodAde" target="_blank" rel="noopener noreferrer" className="action-btn">GitHub</a>
                </div>
              </div>
            </div>
          ) : (
            <>
              {timeoutWarning && (
                <div className="timeout-warning">
                  <div className="warning-content">
                    <span>⚠️ Chat will end in 30 seconds due to inactivity</span>
                    <button 
                      className="extend-btn"
                      onClick={extendSession}
                    >
                      Continue Chat
                    </button>
                  </div>
                </div>
              )}
              
              <div className="chat-messages">
                {messages.map((message) => (
                  <div 
                    key={message.id} 
                    className={`message ${message.type}`}
                  >
                    <div className="message-content">
                      <div className="message-text">{message.text}</div>
                      <div className="message-time">
                        {new Date(message.timestamp).toLocaleTimeString()}
                      </div>
                    </div>
                  </div>
                ))}
                <div ref={messagesEndRef} />
              </div>

              <div className="chat-input-area">
                <div className="input-container">
                  <textarea
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type your message..."
                    className="message-input"
                    rows="1"
                  />
                  <button 
                    onClick={sendMessage}
                    className="send-button"
                    disabled={!newMessage.trim()}
                  >
                    Send
                  </button>
                </div>
                <div className="chat-footer">
                  <small>Press Enter to send • Shift+Enter for new line</small>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}

export default LiveChat;
