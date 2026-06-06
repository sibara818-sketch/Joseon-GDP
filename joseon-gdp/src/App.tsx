import { useState } from "react";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const [entered, setEntered] = useState(false);

  return (
    <>
      <div className={`app-bg ${entered ? "bg-dashboard" : "bg-landing"}`} />
      <div className="app-content">
        {entered ? (
          <Dashboard onBack={() => setEntered(false)} />
        ) : (
          <Landing onEnter={() => setEntered(true)} />
        )}
      </div>
    </>
  );
}
