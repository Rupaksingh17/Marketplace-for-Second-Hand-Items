import { useAuth } from "../context/AuthContext";

function Navbar({ activeView, onChangeView }) {
  const { user, logout } = useAuth();

  const tabs = [
    { key: "browse", label: "Browse" },
    { key: "sell", label: "Sell an item" },
    { key: "messages", label: "Messages" },
    { key: "dashboard", label: "Dashboard" },
  ];

  return (
    <header className="top">
      <div className="top-inner">
        <div className="logo">
          <span className="dot"></span>SastaHUB
        </div>

        <nav className="tabs">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              className={activeView === tab.key ? "active" : ""}
              onClick={() => onChangeView(tab.key)}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="header-right">
          <span className="impact-pill">1.2t CO₂ saved by this community</span>

          {user ? (
            <>
              <div className="avatar-circle" title={user.name}>
                {user.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()}
              </div>
              <button
                className="btn btn-outline"
                style={{ padding: "6px 14px", fontSize: "12px", background: "#fff" }}
                onClick={logout}
              >
                Log out
              </button>
            </>
          ) : (
            <button
              className="btn btn-outline"
              style={{ padding: "6px 14px", fontSize: "12px", background: "#fff" }}
              onClick={() => onChangeView("login")}
            >
              Log in
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;