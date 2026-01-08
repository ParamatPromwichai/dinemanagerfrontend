import { useState } from "react";
import Login from "./Login";
import Register from "./Register";
import Dashboard from "./Dashboard";

function App() {
  const [page, setPage] = useState<
    "login" | "register" | "dashboard"
  >("login");

  return (
    <div>
      {page === "login" && <Login onSuccess={() => setPage("dashboard")} />}
      {page === "register" && <Register />}
      {page === "dashboard" && <Dashboard />}

      <hr />

      {page !== "dashboard" && (
        <>
          {page === "login" ? (
            <button onClick={() => setPage("register")}>
              Go to Register
            </button>
          ) : (
            <button onClick={() => setPage("login")}>
              Back to Login
            </button>
          )}
        </>
      )}
    </div>
  );
}

export default App;
