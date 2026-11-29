import React, { useState } from "react";

import axios from "axios";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import { faPaperPlane, faRobot, faUser, faTimes } from "@fortawesome/free-solid-svg-icons";

import "../../styles/chatbotStyle.css";

 

function ChatbotInterface({ onClose }) {

  const [userInput, setUserInput] = useState("");

  const [messages, setMessages] = useState([]);

  const [loading, setLoading] = useState(false);

 

  const handleSendMessage = async () => {

    if (!userInput.trim()) return;

 

    setMessages((prevMessages) => [

      ...prevMessages,

      { text: userInput, isUser: true },

    ]);

 

    setUserInput("");

 

    setLoading(true);

    try {

      const response = await axios.post("/api/chat", {

        message: userInput,

      });

      setMessages((prevMessages) => [

        ...prevMessages,

        { text: response.data, isUser: false },

      ]);

    } catch (error) {

      console.error("Error during API call:", error);

      setMessages((prevMessages) => [

        ...prevMessages,

        {
          // The chatbot is only available to signed-in users (401 otherwise)
          text: error.response?.status === 401
            ? "Please sign in to use the chatbot."
            : "Sorry, something went wrong.",
          isUser: false,
        },

      ]);

    } finally {

      setLoading(false);

    }

  };

 

  return (

    <div className="chatbot-container">

      <div className="chatbot-header">

        <h3>Trackspenses Chatbot</h3>

      </div>

 

      {/* Messages Section */}

      <div className="chatbot-messages">

        {messages.map((message, index) => (

          <div

            key={index}

            className={message.isUser ? "user-message" : "bot-message"}

          >

            <div className="message-icon">

              <FontAwesomeIcon

                icon={message.isUser ? faUser : faRobot}

                style={{

                  color: message.isUser ? "#007bff" : "#28a745",

                  fontSize: "20px",

                }}

              />

            </div>

            <p>{message.text}</p>

          </div>

        ))}

        {loading && <p className="loading-message">Typing...</p>}

      </div>

 

      {/* Input Section */}

      <div className="chatbot-input">

        <input

          type="text"

          value={userInput}

          onChange={(e) => setUserInput(e.target.value)}

          placeholder="Ask a financial question..."

        />

        <button onClick={handleSendMessage}>

          <FontAwesomeIcon

            icon={faPaperPlane}

            style={{

              color: "#fff",

              fontSize: "18px",

            }}

          />

        </button>

      </div>

    </div>

  );

}

 

export default ChatbotInterface;