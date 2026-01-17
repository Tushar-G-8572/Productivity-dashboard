import { createContext, useEffect, useState } from "react";

export const ThemeDataContext = createContext(null);

const ThemeContext = ({ children }) => {
  const [theme, setTheme] = useState("dark");

  const changeTheme = (value) => {
    setTheme(value);
  };

  // Apply theme to whole app
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <ThemeDataContext.Provider value={{ theme, changeTheme }}>
      {children}
    </ThemeDataContext.Provider>
  );
};

export default ThemeContext;
