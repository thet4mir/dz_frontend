"use client"

import { useState, useEffect } from "react";
import ChatButton from "./chat/ChatButton";
import ChatWindow from "./chat/ChatWindow";
import LoginForm from "./chat/LoginForm";
import { useAuth } from "../hooks/useAuth";
import { useWebSocket } from "../hooks/useWebSocket";
import { useCookieRefresh } from "../hooks/useCookieRefresh";

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { authenticated, checkAuth, login } = useAuth();
  const { messages, sendMessage } = useWebSocket(authenticated);
  const { scheduleRefresh } = useCookieRefresh();

  useEffect(() => {
    checkAuth();
  }, []);

  const handleLogin = async (name, phone) => {
    const success = await login(name, phone);
    if (success) {
      checkAuth();
    }
  };

  const handleSendMessage = (text) => {
    sendMessage(text);
    scheduleRefresh();
  };

  const toggleChat = () => setIsOpen(!isOpen);

  if (authenticated === null) {
    return <p className="text-center mt-10">Checking session...</p>;
  }

  return (
    <>
      <ChatButton isOpen={isOpen} onClick={toggleChat} />
      <ChatWindow isOpen={isOpen} onClose={toggleChat}>
        {authenticated ? (
          <ChatWindow.Messages
            messages={messages}
            onSendMessage={handleSendMessage}
          />
        ) : (
          <LoginForm onLogin={handleLogin} />
        )}
      </ChatWindow>
    </>
  );
};

export default ChatWidget;