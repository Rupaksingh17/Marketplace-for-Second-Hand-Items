import { useState } from "react";
import Navbar from "./components/Navbar";
import Browse from "./pages/Browse";
import Sell from "./pages/Sell";
import Messages from "./pages/Messages";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  const [activeView, setActiveView] = useState("browse");
  const [messageTarget, setMessageTarget] = useState(null);

  function goToMessagesWith(sellerId, sellerName) {
    setMessageTarget({ userId: sellerId, name: sellerName });
    setActiveView("messages");
  }

  return (
    <>
      <Navbar activeView={activeView} onChangeView={setActiveView} />
      <main>
        {activeView === "browse" && <Browse onMessageSeller={goToMessagesWith} />}
        {activeView === "sell" && <Sell />}
        {activeView === "messages" && <Messages presetTarget={messageTarget} />}
        {activeView === "dashboard" && <Dashboard />}
        {activeView === "login" && (
          <Login onSuccess={() => setActiveView("browse")} onSwitchToRegister={() => setActiveView("register")} />
        )}
        {activeView === "register" && (
          <Register onSuccess={() => setActiveView("browse")} onSwitchToLogin={() => setActiveView("login")} />
        )}
      </main>
    </>
  );
}

export default App;