// src/components/ChatWidget.jsx
import React, { useState, useEffect } from 'react';
import ChatWindow from './ChatWindow';

const ChatWidget = ({ config }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    // Check if support is online
    checkOnlineStatus();
  }, []);

  const checkOnlineStatus = async () => {
    try {
      const response = await fetch(`${config.apiUrl}/status`);
      const data = await response.json();
      setIsOnline(data.online);
    } catch (error) {
      console.error('Failed to check online status:', error);
      setIsOnline(false);
    }
  };

  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setUnreadCount(0);
    }
  };

  const handleNewMessage = () => {
    if (!isOpen) {
      setUnreadCount(prev => prev + 1);
    }
  };

  return (
    <div className={`chatbot-widget ${config.theme}`}>
      {isOpen && (
        <ChatWindow
          config={config}
          onClose={() => setIsOpen(false)}
          onNewMessage={handleNewMessage}
        />
      )}
      
      <button
        className={`chat-toggle-button ${isOnline ? 'online' : 'offline'}`}
        onClick={toggleChat}
        aria-label="Toggle chat"
      >
        {isOpen ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 6.41L17.59 5L12 10.59L6.41 5L5 6.41L10.59 12L5 17.59L6.41 19L12 13.41L17.59 19L19 17.59L13.41 12L19 6.41Z"/>
          </svg>
        ) : (
          <>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 2H4C2.9 2 2 2.9 2 4V22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM20 16H6L4 18V4H20V16Z"/>
            </svg>
            {unreadCount > 0 && (
              <span className="unread-badge">{unreadCount}</span>
            )}
          </>
        )}
      </button>
    </div>
  );
};

export default ChatWidget;