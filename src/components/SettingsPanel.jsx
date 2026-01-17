import { useSettings } from "../context/SettingsContext";

const SettingsPanel = () => {
  const { setTheme, setLanguage, resetSettings } = useSettings();

  return (
    <div className="card">
      <h3>Settings</h3>

      <p>Theme</p>
      <button onClick={() => setTheme("light")}>Light</button>
      <button onClick={() => setTheme("dark")}>Dark</button>

      <p>Language</p>
      <button onClick={() => setLanguage("en")}>EN</button>
      <button onClick={() => setLanguage("th")}>TH</button>

      <br /><br />
      <button onClick={resetSettings}>Reset</button>
    </div>
  );
};

export default SettingsPanel;
