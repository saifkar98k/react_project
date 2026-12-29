
import { ThemeContext } from "./ThemeContext";
import { useEffect, useState } from "react";

function ThemeProvider({ children }) {

  const [thememode, setmode] = useState("light");

  useEffect(() => {

    document.documentElement.classList.remove("dark", "light");

    document.documentElement.classList.add(thememode);

  }, [thememode]);

  const value = {
    thememode,
    setmode
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export default ThemeProvider;
