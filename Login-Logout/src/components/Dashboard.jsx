import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Dashboard() {
  const { state, dispatch } = useContext(AuthContext);

  if (!state.isLoggedIn) {
    return null;
  }

  function handleLogout() {
    dispatch({ type: "LOGOUT" });
  }

  return (
    <div>
      <h2>Dashboard</h2>
      <ul>
        <h3>1</h3>
      </ul>
      <ul>
        <h3>121</h3>
      </ul>
      <ul>
        <h3>12321</h3>
      </ul>
      <ul>
        <h3>1234321</h3>
      </ul>

      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Dashboard;