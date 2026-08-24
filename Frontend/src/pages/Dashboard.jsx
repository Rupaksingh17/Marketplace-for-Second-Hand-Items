import { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

function Dashboard() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const authHeader = { headers: { Authorization: `Bearer ${user?.token}` } };

  function loadData() {
    if (!user) return;
    Promise.all([
      axios.get("http://localhost:5000/api/items/mine", authHeader),
      axios.get("http://localhost:5000/api/messages", authHeader),
    ])
      .then(([itemsRes, msgRes]) => {
        setItems(itemsRes.data);
        setConversations(msgRes.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load dashboard data:", err);
        setLoading(false);
      });
  }

  useEffect(() => {
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  async function handleStatusChange(itemId, newStatus) {
    setUpdatingId(itemId);
    try {
      await axios.put(`http://localhost:5000/api/items/${itemId}/status/${newStatus}`, {}, authHeader);
      loadData();
    } catch (err) {
      console.error("Failed to update status:", err);
    } finally {
      setUpdatingId(null);
    }
  }

  if (!user) {
    return (
      <div className="form-wrap">
        <div className="form-card">
          <h2>Your seller dashboard</h2>
          <div className="sub">Please log in to view your dashboard.</div>
        </div>
      </div>
    );
  }

  const activeListings = items.filter((i) => i.status === "available");
  const soldListings = items.filter((i) => i.status === "sold");
  const revenue = soldListings.reduce((sum, i) => sum + i.price, 0);

  const categoryCounts = {};
  items.forEach((i) => {
    categoryCounts[i.category] = (categoryCounts[i.category] || 0) + 1;
  });
  const maxCount = Math.max(1, ...Object.values(categoryCounts));

  const activity = [
    ...items.map((i) => ({
      text: `You listed "${i.title}" for ₹${i.price.toLocaleString("en-IN")}`,
      tag: i.status === "sold" ? "sold" : "listed",
      date: i.createdAt,
    })),
    ...conversations.map((c) => ({
      text: `Conversation with ${c.name}: "${c.lastMessage}"`,
      tag: "message",
      date: c.lastAt,
    })),
  ].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 8);

  return (
    <>
      <div className="section-head"><h2>Your seller dashboard</h2></div>

      {loading ? (
        <div style={{ color: "#5b594e", fontSize: "13.5px" }}>Loading your data…</div>
      ) : (
        <>
          <div className="stat-grid">
            <div className="stat-card">
              <div className="s-lab">Active listings</div>
              <div className="s-val">{activeListings.length}</div>
              <div className="s-delta">{items.length} total posted</div>
            </div>
            <div className="stat-card">
              <div className="s-lab">Items sold</div>
              <div className="s-val">{soldListings.length}</div>
              <div className="s-delta">out of {items.length} listed</div>
            </div>
            <div className="stat-card">
              <div className="s-lab">Revenue</div>
              <div className="s-val">₹{revenue.toLocaleString("en-IN")}</div>
              <div className="s-delta">from sold items</div>
            </div>
            <div className="stat-card">
              <div className="s-lab">Conversations</div>
              <div className="s-val">{conversations.length}</div>
              <div className="s-delta">active chats</div>
            </div>
          </div>

          <div className="chart-card">
            <h3>Your listings</h3>
            {items.length === 0 ? (
              <div style={{ color: "#5b594e", fontSize: "13px" }}>You haven't posted anything yet.</div>
            ) : (
              <ul className="activity-list">
                {items.map((item) => (
                  <li key={item._id}>
                    <span>
                      {item.title} — ₹{item.price.toLocaleString("en-IN")}{" "}
                      <span className="a-tag" style={{ marginLeft: "8px" }}>{item.status}</span>
                    </span>
                    <button
                      className="btn btn-outline"
                      style={{ padding: "4px 12px", fontSize: "11.5px" }}
                      onClick={() => handleStatusChange(item._id, item.status === "sold" ? "available" : "sold")}
                      disabled={updatingId === item._id}
                    >
                      {updatingId === item._id
                        ? "Updating…"
                        : item.status === "sold" ? "Mark as available" : "Mark as sold"}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="chart-card">
            <h3>Your listings by category</h3>
            {Object.keys(categoryCounts).length === 0 ? (
              <div style={{ color: "#5b594e", fontSize: "13px" }}>Post an item to see this chart fill in.</div>
            ) : (
              <div className="bars">
                {Object.entries(categoryCounts).map(([cat, count]) => (
                  <div className="bar-col" key={cat}>
                    <div className="bar" style={{ height: `${(count / maxCount) * 100}%` }}></div>
                    <div className="lab">{cat}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="chart-card">
            <h3>Recent activity</h3>
            {activity.length === 0 ? (
              <div style={{ color: "#5b594e", fontSize: "13px" }}>No activity yet — post a listing or start a conversation.</div>
            ) : (
              <ul className="activity-list">
                {activity.map((a, i) => (
                  <li key={i}>
                    <span>{a.text}</span>
                    <span className="a-tag">{a.tag}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </>
  );
}

export default Dashboard;