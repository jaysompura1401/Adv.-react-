import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Auth() {
  const { user, login, logout } = useContext(AuthContext);

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      {user ? (
        <>
          <h2>Welcome, {user.name} 👋</h2>
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <>
          <h2>Please Login</h2>
          <button onClick={login}>Login</button>
        </>
      )}
    </div>
  );
}

export default Auth;
