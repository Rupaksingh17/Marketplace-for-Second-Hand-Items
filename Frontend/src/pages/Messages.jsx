import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

function Messages({ presetTarget }) {
  const { user } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [activeUserId, setActiveUserId] = useState(null);
  const [activeUserName, setActiveUserName] = useState("");
  const [threadMessages, setThreadMessages] = useState([]);
  const [chatInput, setChatInput] = useState("");
  const [loadingList, setLoadingList] = useState(true);
  const threadBodyRef = useRef(null);

  const authHeader = { headers: { Authorization: `Bearer ${user?.token}` } };

  // load the list of people you've messaged
  useEffect(() => {
    if (!user) return;
    axios.get("http://localhost:5000/api/messages", authHeader)
      .then((res) => {
        setConversations(res.data);
        setLoadingList(false);
        if (presetTarget) {
          setActiveUserId(presetTarget.userId);
          setActiveUserName(presetTarget.name);
        } else if (res.data.length > 0) {
          setActiveUserId(res.data[0].userId);
          setActiveUserName(res.data[0].name);
        }
      })
      .catch((err) => {
        console.error("Failed to load conversations:", err);
        setLoadingList(false);
      });
  }, [user, presetTarget]);
  // load the actual thread whenever the selected person changes
  useEffect(() => {
    if (!user || !activeUserId) return;
    axios.get(`http://localhost:5000/api/messages/${activeUserId}`, authHeader)
      .then((res) => setThreadMessages(res.data))
      .catch((err) => console.error("Failed to load thread:", err));
  }, [activeUserId, user]);

  useEffect(() => {
    if (threadBodyRef.current) threadBodyRef.current.scrollTop = threadBodyRef.current.scrollHeight;
  }, [threadMessages]);

  async function handleSend() {
    if (!chatInput.trim() || !activeUserId) return;
    try {
      await axios.post(
        "http://localhost:5000/api/messages",
        { receiver: activeUserId, text: chatInput.trim() },
        authHeader
      );
      setChatInput("");
      const res = await axios.get(`http://localhost:5000/api/messages/${activeUserId}`, authHeader);
      setThreadMessages(res.data);
    } catch (err) {
      console.error("Failed to send message:", err);
    }
  }

  if (!user) {
    return (
      <div className="form-wrap">
        <div className="form-card">
          <h2>Messages</h2>
          <div className="sub">Please log in to view your messages.</div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="section-head"><h2>Messages</h2></div>
      <div className="chat-wrap">
        <div className="conv-list">
          {loadingList && <div style={{ padding: "16px", fontSize: "13px", color: "#5b594e" }}>Loading…</div>}
          {!loadingList && conversations.length === 0 && (
            <div style={{ padding: "16px", fontSize: "13px", color: "#5b594e" }}>
              No conversations yet. Message a seller from an item's page to start one.
            </div>
          )}
          {conversations.map((c) => (
            <div
              key={c.userId}
              className={"conv-item" + (c.userId === activeUserId ? " active" : "")}
              onClick={() => { setActiveUserId(c.userId); setActiveUserName(c.name); }}
            >
              <div className="cc">{c.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}</div>
              <div>
                <div className="ci-name">{c.name}</div>
                <div className="ci-last">{c.lastMessage}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="thread">
          {activeUserId ? (
            <>
              <div className="thread-head">
                <span>{activeUserName}</span>
              </div>
              <div className="thread-body" ref={threadBodyRef}>
                {threadMessages.map((m) => (
                  <div
                    key={m._id}
                    className={"msg " + (m.sender === user._id ? "me" : "them") + (m.type === "offer" ? " offer" : "")}
                  >
                    {m.text}
                  </div>
                ))}
              </div>
              <div className="thread-input">
                <input
                  type="text"
                  placeholder="Write a message…"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                />
                <button className="btn btn-pine" onClick={handleSend}>Send</button>
              </div>
            </>
          ) : (
            <div style={{ padding: "20px", color: "#5b594e", fontSize: "13.5px" }}>
              Select a conversation, or message a seller from an item to start one.
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Messages;