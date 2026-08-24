function conditionClass(condition) {
  if (condition === "Like new") return "new";
  if (condition === "Fair" || condition === "For parts") return "fair";
  return "good";
}

function ListingCard({ listing, wishlisted, onToggleWishlist, onOpen }) {
  const isSold = listing.status === "sold";

  return (
    <div className="tag-card" onClick={() => onOpen(listing._id)} style={isSold ? { opacity: 0.6 } : {}}>
      {isSold && (
        <span
          style={{
            position: "absolute", top: "10px", left: "10px", zIndex: 3,
            background: "var(--ink)", color: "#fff", fontFamily: "var(--font-mono)",
            fontSize: "10px", fontWeight: 700, padding: "3px 9px", borderRadius: "20px",
            textTransform: "uppercase", letterSpacing: "0.05em",
          }}
        >
          Sold
        </span>
      )}

      <button
        className={"heart" + (wishlisted ? " active" : "")}
        onClick={(e) => {
          e.stopPropagation();
          onToggleWishlist(listing._id);
        }}
      >
        {wishlisted ? "♥" : "♡"}
      </button>

      <img className="thumb" src={listing.img} alt={listing.title} />

      <div className="body">
        <div className="row1">
          <div className="title">{listing.title}</div>
        </div>

        <div className="price">₹{listing.price.toLocaleString("en-IN")}</div>

        <div className="meta">
          <span className={"stamp " + conditionClass(listing.condition)}>{listing.condition}</span>
          {listing.verified && <span className="verified">✓ Verified</span>}
        </div>

        <div className="meta">
          {listing.distance} · {listing.location}
        </div>
      </div>
    </div>
  );
}

export default ListingCard;