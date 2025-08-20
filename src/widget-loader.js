// src/widget-loader.js
import React from 'react';
import ReactDOM from 'react-dom';
import ChatWidget from './components/ChatWidget';
import './styles/widget.css';

class SupportChatbotWidget {
  constructor(config = {}) {
    this.config = {
      apiUrl: config.apiUrl || 'https://your-api.com',
      position: config.position || 'bottom-right',
      theme: config.theme || 'light',
      apiKey: config.apiKey || '',
      userId: config.userId || null,
      ...config
    };
    
    this.container = null;
    this.isInitialized = false;
  }

  init() {
    if (this.isInitialized) {
      console.warn('Support chatbot already initialized');
      return;
    }

    // Wait for DOM to be ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.render());
    } else {
      this.render();
    }
  }

  render() {
    // Create container
    this.container = document.createElement('div');
    this.container.id = 'support-chatbot-widget';
    this.container.className = `chatbot-widget-container ${this.config.position}`;
    
    // Append to body
    document.body.appendChild(this.container);

    // Render React component
    ReactDOM.render(
      React.createElement(ChatWidget, { config: this.config }),
      this.container
    );

    this.isInitialized = true;
  }

  destroy() {
    if (this.container && this.container.parentNode) {
      ReactDOM.unmountComponentAtNode(this.container);
      this.container.parentNode.removeChild(this.container);
      this.isInitialized = false;
    }
  }

  // Public API methods
  show() {
    if (this.container) {
      this.container.style.display = 'block';
    }
  }

  hide() {
    if (this.container) {
      this.container.style.display = 'none';
    }
  }

  toggle() {
    if (this.container) {
      const isHidden = this.container.style.display === 'none';
      this.container.style.display = isHidden ? 'block' : 'none';
    }
  }
}

// Global initialization function
window.SupportChatbot = {
  init: (config) => {
    const widget = new SupportChatbotWidget(config);
    widget.init();
    return widget;
  }
};

// Auto-initialize if config exists
if (window.supportChatbotConfig) {
  window.SupportChatbot.init(window.supportChatbotConfig);
}

export default SupportChatbotWidget;