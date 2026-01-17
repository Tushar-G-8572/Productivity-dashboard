import { useContext } from "react";
import { ThemeDataContext } from "../context/ThemeContext";

const Navbar = () => {
  const { theme, changeTheme } = useContext(ThemeDataContext);

  return (
    <nav
      className="
        flex 
        flex-col 
        sm:flex-row 
        items-start 
        sm:items-center 
        justify-between 
        gap-3
        p-3 
        sm:p-6
      "
    >
      <h1 className="text-xl sm:text-2xl font-bold text-center sm:text-left">
        Productivity Dashboard
      </h1>

      <button
        onClick={() => changeTheme(theme === "light" ? "dark" : "light")}
        className="
          px-3 
          py-2 
          sm:px-4 
          cursor-pointer 
          rounded 
          bg-gray-800 
          text-white
          w-full 
          sm:w-auto
        "
      >
        {theme === "light" ? "Dark" : "Light"} Mode
      </button>
    </nav>
  );
};

export default Navbar;
