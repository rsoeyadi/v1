import { FaMoon, FaSun } from "react-icons/fa";

export default function DarkModeButton() {
  return (
    <button id="theme-toggle" type="button" aria-label="Toggle color theme">
      <FaSun aria-hidden="true" className="dark:hidden" />
      <FaMoon aria-hidden="true" className="hidden dark:block" />
    </button>
  );
}
