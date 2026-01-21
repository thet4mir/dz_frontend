import { useRef, useEffect, useState } from "react";
import { Send } from "lucide-react";
import AiBubble from "../AiBubble";
import UserBubble from "../UserBubble";

const ChatMessages = ({ messages, onSendMessage }) => {
  const [textInput, setTextInput] = useState("");
  const messageEndRef = useRef(null);

  const scrollToBottom = () => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!textInput.trim()) return;
    
    onSendMessage(textInput);
    setTextInput("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      <div className="message-area flex-1 w-full p-4 space-y-5 overflow-y-auto bg-[#120A2B]">
        {messages.map((item, idx) =>
          item.isAgent ? (
            <AiBubble message={item.message} key={idx} />
          ) : (
            <UserBubble message={item.message} key={idx} />
          )
        )}
        <div ref={messageEndRef} />
      </div>

      <div className="p-4 bg-[#1b1b3b] w-full flex items-center space-x-3 border-t-2 border-cyan-400/50">
        <input
          type="text"
          placeholder="Та асуултаа асууна уу..."
          className="flex-1 p-3 rounded-full bg-[#120A2B] text-white border border-gray-600 focus:outline-none focus:border-cyan-400 transition placeholder-gray-500"
          value={textInput}
          onChange={(e) => setTextInput(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button
          className="bg-cyan-500 hover:bg-cyan-400 text-white p-3 rounded-full shadow-lg shadow-cyan-500/40 transition active:scale-95 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={handleSend}
          disabled={!textInput.trim()}
          aria-label="Send message"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </>
  );
};

export default ChatMessages;