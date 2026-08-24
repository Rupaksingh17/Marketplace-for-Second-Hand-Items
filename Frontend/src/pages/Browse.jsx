import { useState, useEffect } from "react";
import axios from "axios";
import FilterRail from "../components/FilterRail";
import ListingCard from "../components/ListingCard";
import ItemModal from "../components/ItemModal";

function Browse({ onMessageSeller }) {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeCat, setActiveCat] = useState("all");
  const [sortMode, setSortMode] = useState("recent");
  const [wishlist, setWishlist] = useState(new Set());
  const [openItemId, setOpenItemId] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/api/items")
      .then((res) => {
        setListings(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load items:", err);
        setLoading(false);
      });
  }, []);

  let visible = listings.filter((l) => activeCat === "all" || l.category === activeCat);

  if (search.trim()) {
    const term = search.toLowerCase();
    visible = visible.filter(
      (l) => l.title.toLowerCase().includes(term) || l.category.toLowerCase().includes(term)
    );
  }

  if (sortMode === "low") visible = [...visible].sort((a, b) => a.price - b.price);
  if (sortMode === "high") visible = [...visible].sort((a, b) => b.price - a.price);

  function toggleWishlist(id) {
    const next = new Set(wishlist);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setWishlist(next);
  }

  const openItem = listings.find((l) => l._id === openItemId);

  return (
    <>
      <div className="hero">
        <div>
          <h1>
            Somebody's
            <br />
            <em>done with it.</em>
            <br />
            Somebody needs it.
          </h1>
          <p className="lede">
            List what you're not using, find what you need, and skip the landfill. Verified sellers,
            in-app offers, and secure payment on every trade.
          </p>
          <div className="hero-stats">
            <div><div className="num">4,382</div><div className="lab">active listings</div></div>
            <div><div className="num">96%</div><div className="lab">verified sellers</div></div>
            <div><div className="num">18 min</div><div className="lab">avg. reply time</div></div>
          </div>
        </div>

        <div className="pinboard">
          <div className="pin-tag t1"><div className="p-title">Oak bookshelf</div><div className="p-price">₹2,400</div></div>
          <div className="pin-tag t2"><div className="p-title">iPhone 12, 64GB</div><div className="p-price">₹18,500</div></div>
          <div className="pin-tag t3"><div className="p-title">Novel set (12)</div><div className="p-price">₹650</div></div>
          <div className="pin-tag t4"><div className="p-title">Study table</div><div className="p-price">₹1,200</div></div>
        </div>
      </div>

      <FilterRail
        search={search} setSearch={setSearch}
        activeCat={activeCat} setActiveCat={setActiveCat}
        sortMode={sortMode} setSortMode={setSortMode}
      />

      <div className="section-head">
        <h2>Nearby listings</h2>
        <span className="count">
          {loading ? "loading…" : `${visible.length} ${visible.length === 1 ? "item" : "items"}`}
        </span>
      </div>

      <div className="grid">
        {visible.map((listing) => (
          <ListingCard
            key={listing._id}
            listing={listing}
            wishlisted={wishlist.has(listing._id)}
            onToggleWishlist={toggleWishlist}
            onOpen={setOpenItemId}
          />
        ))}
      </div>

      {openItem && (
        <ItemModal
          listing={openItem}
          onClose={() => setOpenItemId(null)}
          onMessageSeller={(listing) => {
            setOpenItemId(null);
            if (onMessageSeller && listing.seller) {
              onMessageSeller(listing.seller._id, listing.seller.name);
            }
          }}
        />
      )}
    </>
  );
}

export default Browse;