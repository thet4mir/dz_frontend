import { useState, useEffect, useRef } from "react";

const INITIAL_MESSAGE = {
  message: "👋 Сайн байна уу. \n Би Даланзадгад хотын хиймэл оюун ухаант туслах байна! \n Танд юугаар туслах вэ?",
  isAgent: true,
  done: true,
};

export const useWebSocket = (authenticated) => {
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const wsRef = useRef(null);

  useEffect(() => {
    if (!authenticated) return;

    const ws = new WebSocket("ws://localhost:8000/user/ws/chat");

    ws.onopen = () => {
      console.log("✅ WebSocket connected");
    };

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);
      console.log(data)
      if (data.type === "stream") {
        setMessages((prev) => {
          const last = prev[prev.length - 1];
          if (last?.isAgent && !last.done) {
            const updated = {
              isAgent: true,
              message: last.message + data.token,
              done: false,
            };
            return [...prev.slice(0, -1), updated];
          } else {
            return [...prev, { isAgent: true, message: data.token, done: false }];
          }
        });
      } else if (data.type === "cache") {
        setMessages(data.messages)
      } else if (data.type === "done") {
        setMessages((prev) => {
          const last = prev[prev.length - 1];
          if (last && !last.done) {
            return [...prev.slice(0, -1), { ...last, done: true }];
          }
          return prev;
        });
      }
    };

    ws.onclose = (event) => {
      console.log("❌ WebSocket closed:", event.reason);
    };

    ws.onerror = (err) => {
      console.error("⚠️ WebSocket error:", err);
    };

    wsRef.current = ws;

    return () => {
      ws.close();
    };
  }, [authenticated]);

  const sendMessage = (text) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      setMessages((prev) => [
        ...prev,
        { message: text, isAgent: false, done: true },
      ]);
      wsRef.current.send(text);
    }
  };

  return { messages, sendMessage };
};