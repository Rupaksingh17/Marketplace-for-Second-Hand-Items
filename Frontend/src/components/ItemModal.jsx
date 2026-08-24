import { useState } from "react";

function conditionClass(condition) {
  if (condition === "Like new") return "new";
  if (condition === "Fair" || condition === "For parts") return "fair";
  return "good";
}

function ItemModal({ listing, onClose, onMessageSeller }) {
  const [offerValue, setOfferValue] = useState("");
  const [statusMsg, setStatusMsg] = useState("");

  if (!listing) return null;

  const sellerName = listing.seller && listing.seller.name ? listing.seller.name : "Unknown seller";
  const sellerRating = listing.seller && listing.seller.rating ? listing.seller.rating : "—";
  const sellerVerified = listing.seller && listing.seller.verified;
  const isSold = listing.status === "sold";

  const co2Saved = Math.round(listing.price / 300 + 8);

  function handleSendOffer() {
    if (!offerValue) {
      setStatusMsg("Enter an amount first.");
      return;
    }
    setStatusMsg(
      `Offer of ₹${parseInt(offerValue).toLocaleString("en-IN")} sent to ${sellerName}. They usually reply within a couple of hours.`
    );
  }

  function handleBuyNow() {
    setStatusMsg("Redirecting to secure checkout — payment is held in escrow until you confirm receipt.");
  }

  return (
    <div className="overlay open" onClick={(e) => e.target.classList.contains("overlay") && onClose()}>
      <div className="modal">
        {listing.images && listing.images.length > 0 ? (
          <img className="m-img" src={listing.images[0]} alt={listing.title} />
        ) : (
          <div className="m-img" style={{ background: "var(--sage-light)", display: "flex", alignItems: "center", justifyContent: "center", color: "#5b594e" }}>
            No photo added
          </div>
        )}

        <div className="m-body">
          <button className="m-close" onClick={onClose}>✕</button>

          <h3>{listing.title}</h3>
          <div className="m-price">₹{listing.price.toLocaleString("en-IN")}</div>

          <div className="meta" style={{ marginBottom: "10px" }}>
            <span className={"stamp " + conditionClass(listing.condition)}>{listing.condition}</span>
            &nbsp; {listing.location}
            {isSold && (
              <span className="stamp fair" style={{ marginLeft: "8px", background: "var(--ink)" }}>Sold</span>
            )}
          </div>

          <div className="m-desc">{listing.description || "No description provided."}</div>

          <div className="seller-box">
            <div className="sc">{sellerName.split(" ").map((w) => w[0]).join("").slice(0, 2)}</div>
            <div>
              <div style={{ fontWeight: 600, fontSize: "13.5px" }}>
                {sellerName} {sellerVerified && <span className="verified">✓ verified</span>}
              </div>
              <div className="stars">★★★★★ {sellerRating}</div>
            </div>
          </div>

          {isSold ? (
            <div style={{ background: "var(--sage-light)", padding: "12px 14px", borderRadius: "10px", fontSize: "13.5px", marginBottom: "14px", fontWeight: 600 }}>
              This item has already been sold.
            </div>
          ) : (
            <div className="offer-box">
              <label>Make an offer</label>
              <div className="offer-row">
                <input
                  type="text"
                  placeholder={`Enter amount, e.g. ${Math.round(listing.price * 0.85)}`}
                  value={offerValue}
                  onChange={(e) => setOfferValue(e.target.value)}
                />
                <button className="btn btn-outline" onClick={handleSendOffer}>Send offer</button>
              </div>
              {statusMsg && <div className="offer-msg" style={{ display: "block" }}>{statusMsg}</div>}
            </div>
          )}

          <div className="btn-row">
            {!isSold && (
              <button className="btn btn-brick" onClick={handleBuyNow}>
                Buy now, ₹{listing.price.toLocaleString("en-IN")}
              </button>
            )}
            <button className="btn btn-pine" onClick={() => onMessageSeller(listing)}>
              Message seller
            </button>
          </div>

          <div className="carbon-line">🌱 Buying this reused saves roughly {co2Saved} kg of CO₂ vs. buying new</div>

          <div className="share-row">
            <a href="#" title="Share on WhatsApp">W</a>
            <a href="#" title="Share on Facebook">f</a>
            <a href="#" title="Share on Instagram">I</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ItemModal;