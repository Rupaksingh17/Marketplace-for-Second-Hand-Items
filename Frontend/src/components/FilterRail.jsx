const categories = ["all", "Furniture", "Electronics", "Books", "Clothing", "Appliances"];

function FilterRail({ search, setSearch, activeCat, setActiveCat, sortMode, setSortMode }) {
  return (
    <div className="filter-rail">
      <input
        type="text"
        placeholder='Search for anything — "study table", "iPhone", "winter jacket"'
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {categories.map((cat) => (
        <button
          key={cat}
          className={"chip" + (activeCat === cat ? " active" : "")}
          onClick={() => setActiveCat(cat)}
        >
          {cat === "all" ? "All" : cat}
        </button>
      ))}

      <select
        className="sort-select"
        value={sortMode}
        onChange={(e) => setSortMode(e.target.value)}
      >
        <option value="recent">Sort: most recent</option>
        <option value="low">Sort: price, low to high</option>
        <option value="high">Sort: price, high to low</option>
      </select>
    </div>
  );
}

export default FilterRail;