import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { state } = useContext(AuthContext);

  return (
    <div>
      {state.isLoggedIn
        ? `Welcome, ${state.user.name}`
        : "Please Login"}
    </div>
  );
}

export default Navbar;