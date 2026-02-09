import { useContext } from "react";
import { ThemeContext } from "./context/ThemeContext";
import ThemeToggle from "./components/ThemeToggle";
import Auth from "./components/Auth";

function App() {
  const { theme } = useContext(ThemeContext);

  const appStyle = {
    height: "100vh",
    backgroundColor: theme === "light" ? "#ffffff" : "#222222",
    color: theme === "light" ? "#000000" : "#ffffff",
    transition: "0.3s",
  };

  return (
    <div style={appStyle}>
      <h1 style={{ textAlign: "center" }}>Context API Project</h1>
      <ThemeToggle />
      <Auth />
    </div>
  );
}

export default App;
