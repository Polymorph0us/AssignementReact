import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Login() {
  const { dispatch } = useContext(AuthContext);
  const [username, setUsername] = useState("");

  function handleLogin() {
    dispatch({
      type: "LOGIN",
      payload: { name: username }
    });
  }

  return (
    <div>
      <input
        placeholder="Enter username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <button onClick={handleLogin}>
        Login
      </button>
    </div>
  );
}

export default Login;