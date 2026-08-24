import { useState } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const conditions = ["Like new", "Good", "Fair", "For parts"];
const categories = ["Furniture", "Electronics", "Books", "Clothing", "Appliances"];

function Sell() {
  const { user } = useAuth();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Furniture");
  const [price, setPrice] = useState("");
  const [condition, setCondition] = useState("Good");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [allowPickup, setAllowPickup] = useState(true);
  const [allowDelivery, setAllowDelivery] = useState(true);
  const [photosAdded, setPhotosAdded] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");

  function resetForm() {
    setTitle(""); setCategory("Furniture"); setPrice(""); setCondition("Good");
    setLocation(""); setDescription(""); setAllowPickup(true); setAllowDelivery(true);
    setPhotosAdded(false);
  }

  async function handlePost() {
    if (!user) {
      setStatusMsg("Please log in before posting a listing.");
      return;
    }
    if (!title.trim() || !price) {
      setStatusMsg("Please fill in at least a title and price.");
      return;
    }

    setSubmitting(true);
    setStatusMsg("");

    try {
      await axios.post(
        "http://localhost:5000/api/items",
        {
          title: title.trim(), category, price: Number(price), condition,
          location: location.trim(), description: description.trim(),
          allowPickup, allowDelivery,
        },
        { headers: { Authorization: `Bearer ${user.token}` } }
      );

      setStatusMsg("Listing posted successfully! Check the Browse tab to see it.");
      resetForm();
    } catch (err) {
      console.error("Failed to post listing:", err);
      setStatusMsg(err.response?.data?.message || "Something went wrong while posting.");
    } finally {
      setSubmitting(false);
    }
  }

  if (!user) {
    return (
      <div className="form-wrap">
        <div className="form-card">
          <h2>List an item</h2>
          <div className="sub">You need to be logged in to post a listing. Please log in or create an account first.</div>
        </div>
      </div>
    );
  }

  return (
    <div className="form-wrap">
      <div className="form-card">
        <h2>List an item</h2>
        <div className="sub">Good photos and an honest condition rating get 3x more offers.</div>

        <div className="dropzone" onClick={() => setPhotosAdded(true)}>
          <strong>{photosAdded ? "Photos added ✓" : "Drop photos here, or click to upload"}</strong>
          Up to 8 photos · JPG or PNG · first photo becomes the cover
        </div>

        <div className="field">
          <label>Title</label>
          <input type="text" placeholder="e.g. Solid oak study table, barely used" value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>

        <div className="field-row">
          <div className="field">
            <label>Category</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="field">
            <label>Asking price (₹)</label>
            <input type="text" placeholder="1,500" value={price} onChange={(e) => setPrice(e.target.value.replace(/[^0-9]/g, ""))} />
          </div>
        </div>

        <div className="field">
          <label>Condition</label>
          <div className="condition-picker">
            {conditions.map((c) => (
              <button key={c} className={condition === c ? "selected" : ""} onClick={() => setCondition(c)}>{c}</button>
            ))}
          </div>
        </div>

        <div className="field">
          <label>Location</label>
          <input type="text" placeholder="e.g. Kolar Road, Bhopal" value={location} onChange={(e) => setLocation(e.target.value)} />
        </div>

        <div className="field">
          <label>Description</label>
          <textarea rows="4" placeholder="What is it, why you're selling, anything a buyer should know" value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>

        <div className="toggle-row">
          <label><input type="checkbox" checked={allowPickup} onChange={(e) => setAllowPickup(e.target.checked)} /> Allow local pickup (cash on meetup)</label>
          <label><input type="checkbox" checked={allowDelivery} onChange={(e) => setAllowDelivery(e.target.checked)} /> Allow delivery with online payment</label>
        </div>

        {statusMsg && <div style={{ marginBottom: "14px", fontSize: "13px", color: "var(--pine)" }}>{statusMsg}</div>}

        <div className="btn-row">
          <button className="btn btn-brick" onClick={handlePost} disabled={submitting}>
            {submitting ? "Posting…" : "Post listing"}
          </button>
          <button className="btn btn-outline">Save as draft</button>
        </div>
      </div>
    </div>
  );
}

export default Sell;