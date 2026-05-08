// src/pages/Chat.jsx
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import '../assets/css/chat.css'; 
import ReactMarkdown from 'react-markdown';

import logoAutomatBot from '../assets/img/Automat2.png';

const Chat = () => {
  const navigate = useNavigate();
  const messagesEndRef = useRef(null); 
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  const API_URL = 'https://ossapp.ossayasociados.com.co/api'; 

  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'assistant',
      text: '¡Hola! 👋 Soy AutoBot. Pregúntame sobre cambios de moneda 💰, tips de viaje ✈️ o el clima de las sedes del mundial 🏟️.',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const tipMessage = {
        id: Date.now(),
        type: 'assistant',
        isCard: true,
        cardData: {
          image: 'https://images.unsplash.com/photo-1551009175-15bdf9dcb580?w=400&h=300&fit=crop',
          title: 'Tip del día',
          description: 'El PATH de Toronto conecta edificios subterráneos. ¡Úsalo en invierno!',
          button: 'Ver mapa'
        },
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, tipMessage]);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const sendMessageToGemini = async (userText) => {
    setIsTyping(true);

    try {
        const response = await fetch(`${API_URL}/chat`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ message: userText })
        });

        const data = await response.json();

        if (response.ok) {
            const botMsg = {
                id: Date.now(),
                type: 'assistant',
                text: data.reply,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setMessages(prev => [...prev, botMsg]);
        } else {
            throw new Error('Error en el servidor');
        }

    } catch (error) {
        console.error("Error chat:", error);
        const errorMsg = {
            id: Date.now(),
            type: 'assistant',
            text: 'Lo siento, AutoBot tiene problemas de conexión con la central. 🔌 Intenta de nuevo.',
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages(prev => [...prev, errorMsg]);
    } finally {
        setIsTyping(false);
    }
  };

  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMsg = {
      id: Date.now(),
      type: 'user',
      text: inputText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, userMsg]);
    sendMessageToGemini(inputText);
    setInputText('');
  };

  const handleQuickAction = (action) => {
    const userMsg = {
        id: Date.now(),
        type: 'user',
        text: action,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, userMsg]);
    sendMessageToGemini(action);
  };

  return (
    <div className="chat-container">
      
      {/* HEADER */}
    <div className="chat-header" style={{ position: 'sticky', top: 0, zIndex: 1000 }}>
        <div className="header-left">
          <div className="back-button" onClick={() => navigate('/home')}>
            <svg width="24" height="24" fill="white" viewBox="0 0 24 24">
              <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
            </svg>
          </div>
          <div className="assistant-info">
            <a href="https://automatsoft.com/website/" target="_blank" rel="noopener noreferrer" className="assistant-avatar" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0', overflow: 'hidden', backgroundColor: 'white' }}>
                <img 
                    src={logoAutomatBot} 
                    alt="Logo AutoBot" 
                    style={{ 
                        width: '100%', 
                        height: '100%', 
                        objectFit: 'contain', 
                        transform: 'scale(3.5)' 
                    }} 
                />
            </a>
            
            <div className="assistant-details">
              <div className="assistant-name">AutoBot</div>
              <div className="assistant-status">
                <span className="status-indicator"></span>
                <span>En línea con AutoBot AI</span>
              </div>
            </div>
          </div>
        </div>
        <div className="header-actions">
           <div className="action-button">⋮</div>
        </div>
      </div>

      {/* MENSAJES */}
      <div className="chat-messages">
        <div className="date-divider">
          <span className="date-text">Hoy</span>
        </div>

        {messages.map((msg) => (
          <div key={msg.id} className={`message ${msg.type}`}>
            <div className="message-content">
              {msg.isCard ? (
                <div className="chat-card">
                  <img src={msg.cardData.image} alt={msg.cardData.title} className="chat-card-image" />
                  <div className="chat-card-content">
                    <div className="chat-card-title">{msg.cardData.title}</div>
                    <div className="chat-card-description">{msg.cardData.description}</div>
                    <button className="chat-card-button">{msg.cardData.button}</button>
                  </div>
                </div>
              ) : (
               <div className="message-text">
                  <ReactMarkdown>{msg.text}</ReactMarkdown>
                </div>
              )}
              <div className="message-time">{msg.time}</div>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="message assistant">
             <div className="typing-indicator">
                <span className="typing-dot"></span><span className="typing-dot"></span><span className="typing-dot"></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* 🟢 NUEVOS QUICK ACTIONS (BOTONES INFERIORES) */}
      <div className="quick-actions" style={{ overflowX: 'auto', whiteSpace: 'nowrap', padding: '10px 15px', scrollbarWidth: 'none', display: 'flex', gap: '8px' }}>
        {[
            '🌤️ Clima en CDMX', 
            '☀️ Clima Guadalajara', 
            '🌴 Clima Miami', 
            '💵 100 USD a COP', 
            '🇲🇽 100 MXN a COP', 
            '🇨🇴 100 COP a USD'
        ].map(action => (
            <button 
                key={action} 
                className="quick-action" 
                onClick={() => handleQuickAction(action)}
                style={{ flexShrink: 0, padding: '8px 15px', borderRadius: '20px', border: '1px solid #e2e8f0', background: 'white', color: '#334155', fontSize: '13px', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}
            >
                {action}
            </button>
        ))}
      </div>

      {/* INPUT ÁREA */}
      <div className="chat-input-container">
        <div className="input-wrapper">
          <button className="attach-button">
            <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M16.5 6v11.5c0 2.21-1.79 4-4 4s-4-1.79-4-4V5c0-1.38 1.12-2.5 2.5-2.5s2.5 1.12 2.5 2.5v10.5c0 .55-.45 1-1 1s-1-.45-1-1V6H10v9.5c0 1.38 1.12 2.5 2.5 2.5s2.5-1.12 2.5-2.5V5c0-2.21-1.79-4-4-4S7 2.79 7 5v12.5c0 3.04 2.46 5.5 5.5 5.5s5.5-2.46 5.5-5.5V6h-1.5z"/></svg>
          </button>
          <input 
            type="text" 
            className="chat-input" 
            placeholder="Pregunta sobre dinero, lugares o clima..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
          />
          <button className="emoji-button">😊</button>
        </div>
        <button className="send-button" onClick={handleSend}>
            <svg width="24" height="24" fill="white" viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
        </button>
      </div>

      {/* BOTTOM NAVIGATION BLINDADA */}
      <div className="bottom-nav" style={{position: 'fixed', bottom: 0, left: 0, right: 0, width: '100%', background: 'white', display: 'flex', justifyContent: 'space-between', padding: '12px 15px 20px 15px', boxShadow: '0 -10px 25px rgba(0,0,0,0.05)', zIndex: 99999, borderTopLeftRadius: '25px', borderTopRightRadius: '25px', boxSizing: 'border-box'}}>
          <div onClick={() => navigate('/home')} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#94a3b8', cursor: 'pointer' }}>
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
              <span style={{ fontSize: '11px', fontWeight: '700', marginTop: '4px' }}>Inicio</span>
          </div>

          <div onClick={() => navigate('/my-trip')} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#94a3b8', cursor: 'pointer' }}>
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm4 18H6V4h7v5h5v11z"/></svg>
              <span style={{ fontSize: '11px', fontWeight: '700', marginTop: '4px' }}>Mi Viaje</span>
          </div>

          <div onClick={() => navigate('/chat')} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', color: 'var(--primary-color, #004b87)', cursor: 'pointer' }}>
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M21 6h-2v9H6v2c0 .55.45 1 1 1h11l4 4V7c0-.55-.45-1-1-1zm-4 6V3c0-.55-.45-1-1-1H3c-.55 0-1 .45-1 1v14l4-4h10c.55 0 1-.45 1-1z"/></svg>
              <span style={{ fontSize: '11px', fontWeight: '800', marginTop: '4px' }}>AutoBot</span>
          </div>

          <div onClick={() => navigate('/profile')} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#94a3b8', cursor: 'pointer' }}>
              <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
              <span style={{ fontSize: '11px', fontWeight: '700', marginTop: '4px' }}>Perfil</span>
          </div>
      </div>
    </div>
  );
};

export default Chat;