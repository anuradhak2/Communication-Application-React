import React, { useEffect, useState } from "react";
import axios from "axios";

function GroupChat() {

  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  const loggedInUser = JSON.parse(localStorage.getItem("loggedUser")) || {};

  const API_URL = "http://localhost:8080/api/chat";

  // Load messages on page load
  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      console.log("Refresh clicked");
      console.log("Fetching messages from API:", API_URL);
      const response = await axios.get(API_URL);
      setText("");
      setMessages(response.data);
    } catch (error) {
      console.error("Error fetching messages", error);
    }
  };

  // Send message
  const handleSend = async () => {
    if (!text.trim()) return;
    try {
      const newMessage = {
        message: text,
        username: loggedInUser.name
      };
      await axios.post(API_URL, newMessage);
      setText("");
      fetchMessages();

    } catch (error) {
      console.error("Error sending message", error);
    }
  };

  return (
    <div>

      <h3>Group Chat</h3>

      <div className="border p-3 mt-3" style={{ height: "300px", overflowY: "auto" }}>

        {messages.map((msg) => (
          <p key={msg.id}>
            [{new Date(msg.createdAt).toLocaleString()}]
            {` ${msg.username} : ${msg.message}`}
          </p>
        ))}

      </div>

      <div className="mt-3">

        <input
          type="text"
          className="form-control mb-2"
          placeholder="Enter message"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <button className="btn btn-primary me-2" onClick={handleSend}>Send</button>
        <button className="btn btn-primary me-2" onClick={fetchMessages}>Refresh</button>

      </div>

    </div>
  );
}

export default GroupChat;
