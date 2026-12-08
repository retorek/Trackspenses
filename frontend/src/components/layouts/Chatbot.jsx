// Floating financial assistant: a round button that opens the chat window.
import React, { useEffect, useRef, useState } from 'react';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';
import { FaRobot } from 'react-icons/fa';
import { FiSend, FiX } from 'react-icons/fi';
import '../../styles/Chatbot.css';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [userInput, setUserInput] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  // Keep the latest message in view
  useEffect(() => {
    // Braces: the effect must not return the result of scrollIntoView
    endRef.current?.scrollIntoView({ block: 'nearest' });
  }, [messages, loading, isOpen]);

  const addMessage = (text, isUser) =>
    setMessages((previous) => [...previous, { text, isUser }]);

  const handleSendMessage = async (event) => {
    event.preventDefault();
    const text = userInput.trim();
    if (!text || loading) return;

    addMessage(text, true);
    setUserInput('');
    setLoading(true);
    try {
      const response = await axios.post('/api/chat', { message: text });
      addMessage(String(response.data), false);
    } catch (error) {
      // The chatbot is only available to signed-in users (401 otherwise)
      addMessage(
        error.response?.status === 401
          ? 'Please sign in to use the chatbot.'
          : 'Sorry, something went wrong.',
        false
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {isOpen && (
        <section className="chatbot" aria-label="Trackspenses chatbot">
          <header className="chatbot-header">
            <FaRobot />
            <div>
              <strong>Trackspenses Assistant</strong>
              <span>Ask about money and budgeting</span>
            </div>
          </header>

          <div className="chatbot-messages" aria-live="polite">
            <div className="chat-bubble">Hi! How can I help with your finances today?</div>
            {messages.map((message, index) => (
              <div key={index} className={`chat-bubble ${message.isUser ? 'is-user' : ''}`}>
                {message.isUser ? message.text : <ReactMarkdown>{message.text}</ReactMarkdown>}
              </div>
            ))}
            {loading && <div className="chat-bubble chat-typing">Typing...</div>}
            <div ref={endRef} />
          </div>

          <form className="chatbot-input" onSubmit={handleSendMessage}>
            <input
              type="text"
              className="input"
              value={userInput}
              maxLength={500}
              onChange={(event) => setUserInput(event.target.value)}
              placeholder="Ask a financial question..."
              aria-label="Your question"
            />
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading || !userInput.trim()}
              aria-label="Send"
            >
              <FiSend />
            </button>
          </form>
        </section>
      )}

      <button
        type="button"
        className="chatbot-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close chatbot' : 'Open chatbot'}
      >
        {isOpen ? <FiX /> : <FaRobot />}
      </button>
    </>
  );
}
