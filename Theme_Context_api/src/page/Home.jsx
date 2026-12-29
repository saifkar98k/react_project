
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import "./Home.css";

function Home() {

  const { thememode, setmode } = useContext(ThemeContext);

  const isDark = thememode === "dark";

  return (
    <div className="home">

      <h1>Theme Switcher</h1>

      <div className="theme-card">

        <h2>Customize Appearance</h2>

        <p>
          Current Theme: {thememode}
        </p>

        <label className="switch">

          <input
            type="checkbox"
            checked={isDark}
            onChange={() => {
              setmode(prev =>
                prev === "light" ? "dark" : "light"
              );
            }}
          />

          <span className="slider"></span>

        </label>

        <p>
          {isDark ? "Dark Mode ON" : "Light Mode ON"}
        </p>

      </div>

    </div>
  );
}

export default Home;
