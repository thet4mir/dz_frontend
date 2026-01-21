import { Bot, X } from "lucide-react";
import ChatMessages from "./ChatMessages";

const ChatWindow = ({ isOpen, onClose, children }) => {
  return (
    <div
      className={`fixed bottom-0 md:bottom-5 right-0 md:right-10 w-full md:w-96 h-full md:h-128 flex flex-col items-center backdrop-blur border border-n-1/10 rounded-2xl z-99 transition-all duration-300 ease-in-out
        ${isOpen ? "opacity-100 scale-100 translate-y-0" : "opacity-0 scale-95 translate-y-4 pointer-events-none"}`}
    >
      <ChatHeader onClose={onClose} />
      {children}
    </div>
  );
};

const ChatHeader = ({ onClose }) => {
  return (
    <div className="chat-header-lift p-4 text-white w-full flex items-center justify-between rounded-t-xl z-10">
      <div className="flex items-center space-x-3">
        <div className="p-2 rounded-full bg-cyan-500/10 border border-cyan-400 shadow-lg shadow-cyan-500/30">
          <Bot className="w-6 h-6 text-cyan-400" />
        </div>
        <div>
          <h2 className="body-2 font-bold">Dalanzadgad Agent</h2>
          <p className="text-xs text-gray-400 flex items-center space-x-1">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            <span>Online</span>
          </p>
        </div>
      </div>
      <button
        className="text-gray-400 hover:text-white transition cursor-pointer"
        onClick={onClose}
        aria-label="Close chat"
      >
        <X className="w-6 h-6" />
      </button>
    </div>
  );
};

ChatWindow.Messages = ChatMessages;

export default ChatWindow;